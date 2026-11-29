package br.edu.utfpr.pb.prjgamegift1.server.service;

import br.edu.utfpr.pb.prjgamegift1.server.dto.FreightDTO;
import java.util.List;

public interface IFreightService {
    List<FreightDTO> calculate(String cep);
}
