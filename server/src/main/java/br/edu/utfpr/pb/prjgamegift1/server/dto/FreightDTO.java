package br.edu.utfpr.pb.prjgamegift1.server.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

//As classes de Freight são responsáveis pela api de
// cálculo de frete
public class FreightDTO {

    private Long id;
    private String name;
    private String company;
    private BigDecimal price;
    private Integer deliveryTime;

}
