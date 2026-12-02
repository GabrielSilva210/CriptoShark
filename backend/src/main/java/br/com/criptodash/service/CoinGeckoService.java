package br.com.criptodash.service;

import tools.jackson.databind.JsonNode;
import org.springframework.stereotype.Service;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

@Service
public class CoinGeckoService {

    private final RestClient restClient;

    public CoinGeckoService(RestClient coinGeckoRestClient) {
        this.restClient = coinGeckoRestClient;
    }

    /** Encaminha uma consulta permitida para a API da CoinGecko. */
    public JsonNode get(String endpoint, MultiValueMap<String, String> params) {
        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path(endpoint)
                        .queryParams(params)
                        .build())
                .retrieve()
                .body(JsonNode.class);
    }
}
