package br.com.criptoshark.controller;

import br.com.criptoshark.service.CoinGeckoService;
import tools.jackson.databind.JsonNode;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cg")
@CrossOrigin(origins = "http://localhost:5173")
public class CoinController {

    private final CoinGeckoService coinGeckoService;

    public CoinController(CoinGeckoService coinGeckoService) {
        this.coinGeckoService = coinGeckoService;
    }

    @GetMapping("/global")
    public JsonNode getGlobal(@RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/global", params);
    }

    @GetMapping("/search")
    public JsonNode search(@RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/search", params);
    }

    @GetMapping("/coins/markets")
    public JsonNode getMarkets(@RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/coins/markets", params);
    }

    @GetMapping("/coins/{id}/ohlc")
    public JsonNode getOhlc(
            @PathVariable String id,
            @RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/coins/" + id + "/ohlc", params);
    }

    @GetMapping("/coins/{id}/market_chart")
    public JsonNode getMarketChart(
            @PathVariable String id,
            @RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/coins/" + id + "/market_chart", params);
    }

    @GetMapping("/coins/{id}")
    public JsonNode getCoinDetails(
            @PathVariable String id,
            @RequestParam MultiValueMap<String, String> params) {
        return coinGeckoService.get("/coins/" + id, params);
    }
}
