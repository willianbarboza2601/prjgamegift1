package br.edu.utfpr.pb.prjgamegift1.server.controller;

import br.edu.utfpr.pb.prjgamegift1.server.dto.FreightDTO;
import br.edu.utfpr.pb.prjgamegift1.server.service.IFreightService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClientException;

import java.util.List;

@RestController
@RequestMapping("freight")
@RequiredArgsConstructor
public class FreightController {

    private final IFreightService freightService;

    @GetMapping
    public ResponseEntity<List<FreightDTO>> calculate(
            @RequestParam String cep) {

        if (!cep.matches("\\d{5}-?\\d{3}")) {
            return ResponseEntity.badRequest().build();
        }

        try {
            return ResponseEntity.ok(
                    freightService.calculate(cep)
            );
        } catch (RestClientException exception) {
            return ResponseEntity.status(502).build();
        }
    }
}
