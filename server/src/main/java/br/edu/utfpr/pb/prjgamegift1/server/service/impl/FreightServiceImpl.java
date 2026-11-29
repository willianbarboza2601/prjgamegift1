package br.edu.utfpr.pb.prjgamegift1.server.service.impl;

import br.edu.utfpr.pb.prjgamegift1.server.dto.FreightDTO;
import br.edu.utfpr.pb.prjgamegift1.server.service.IFreightService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class FreightServiceImpl implements IFreightService {

    @Value("${melhorenvio.url}")
    private String url;

    @Value("${melhorenvio.token}")
    private String token;

    @Value("${melhorenvio.cep-origem}")
    private String originCep;

    @Value("${melhorenvio.user-agent}")
    private String userAgent;

    private final RestClient restClient = RestClient.create();

    @Override
    public List<FreightDTO> calculate(String cep) {

        String cleanCep = cep.replaceAll("\\D", "");

        Map<String, Object> body = Map.of(
                "from", Map.of(
                        "postal_code", originCep
                ),
                "to", Map.of(
                        "postal_code", cleanCep
                ),
                "products", List.of(
                        Map.of(
                                "id", "1",
                                "width", 15,
                                "height", 10,
                                "length", 20,
                                "weight", 0.5,
                                "insurance_value", 100,
                                "quantity", 1
                        )
                )
        );

        Map<?, ?>[] response = restClient.post()
                .uri(url + "/api/v2/me/shipment/calculate")
                .headers(headers -> {
                    headers.setBearerAuth(token);
                    headers.setContentType(MediaType.APPLICATION_JSON);
                    headers.setAccept(List.of(MediaType.APPLICATION_JSON));
                    headers.set(HttpHeaders.USER_AGENT, userAgent);
                })
                .body(body)
                .retrieve()
                .body(Map[].class);

        List<FreightDTO> freights = new ArrayList<>();

        if (response == null) {
            return freights;
        }

        for (Map<?, ?> item : response) {

            if (item.get("error") != null ||
                    item.get("custom_price") == null ||
                    item.get("custom_delivery_time") == null) {
                continue;
            }

            Map<?, ?> company = (Map<?, ?>) item.get("company");

            FreightDTO freight = FreightDTO.builder()
                    .id(Long.valueOf(item.get("id").toString()))
                    .name(item.get("name").toString())
                    .company(company.get("name").toString())
                    .price(new BigDecimal(
                            item.get("custom_price").toString()
                    ))
                    .deliveryTime(Integer.valueOf(
                            item.get("custom_delivery_time").toString()
                    ))
                    .build();

            freights.add(freight);
        }

        return freights;
    }
}
