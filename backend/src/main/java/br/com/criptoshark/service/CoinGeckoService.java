
package br.com.criptoshark.service;

import tools.jackson.databind.JsonNode;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.TreeMap;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class CoinGeckoService {

    private final RestClient restClient;

    private final Map<String, CacheEntry> cache = new ConcurrentHashMap<>();

    private long rateLimitUntil = 0;

    public CoinGeckoService(RestClient coinGeckoRestClient) {
        this.restClient = coinGeckoRestClient;
    }

    public synchronized JsonNode get(
            String endpoint,
            MultiValueMap<String, String> params) {

        String cacheKey = createCacheKey(endpoint, params);

        CacheEntry cached = cache.get(cacheKey);

        if (cached != null && !cached.isExpired()) {
            System.out.println("CACHE HIT: " + endpoint);
            return cached.data();
        }

        if (System.currentTimeMillis() < rateLimitUntil) {
            System.out.println("RATE LIMIT: aguardando liberação da CoinGecko");

            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS,
                    "Aguardando liberação do limite da CoinGecko."
            );
        }

        try {
            System.out.println("CONSULTANDO COINGECKO: " + endpoint);

            JsonNode response = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path(endpoint)
                            .queryParams(params)
                            .build())
                    .retrieve()
                    .body(JsonNode.class);

            if (response != null) {
                cache.put(
                        cacheKey,
                        new CacheEntry(
                                response,
                                System.currentTimeMillis(),
                                getCacheDuration(endpoint)
                        )
                );
            }

            return response;

        } catch (RestClientResponseException e) {

            System.err.println("Erro na CoinGecko!");
            System.err.println("Status HTTP: " + e.getStatusCode());
            System.err.println("Resposta: " + e.getResponseBodyAsString());

            if (e.getStatusCode().value() == 429) {

                rateLimitUntil = System.currentTimeMillis() + 60_000;

                throw new ResponseStatusException(
                        HttpStatus.TOO_MANY_REQUESTS,
                        "Limite da CoinGecko atingido. Aguarde 60 segundos."
                );
            }

            throw e;
        }
    }

    private String createCacheKey(
            String endpoint,
            MultiValueMap<String, String> params) {

        StringBuilder key = new StringBuilder(endpoint);

        Map<String, String> sortedParams = new TreeMap<>();

        params.forEach((name, values) ->
                sortedParams.put(name, String.join(",", values)));

        sortedParams.forEach((name, value) ->
                key.append("|").append(name).append("=").append(value));

        return key.toString();
    }

    private long getCacheDuration(String endpoint) {

        if (endpoint.equals("/global")
                || endpoint.equals("/coins/markets")
                || endpoint.endsWith("/ohlc")
                || endpoint.endsWith("/market_chart")) {
            return 60_000;
        }

        if (endpoint.equals("/search")) {
            return 30_000;
        }

        if (endpoint.matches("/coins/[^/]+")) {
            return 300_000;
        }

        return 60_000;
    }

    private record CacheEntry(
            JsonNode data,
            long createdAt,
            long duration) {

        boolean isExpired() {
            return System.currentTimeMillis() - createdAt >= duration;
        }
    }
}
