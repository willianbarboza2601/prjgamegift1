package br.edu.utfpr.pb.prjgamegift1.server.service.impl;

import br.edu.utfpr.pb.prjgamegift1.server.dto.FreightDTO;
import br.edu.utfpr.pb.prjgamegift1.server.dto.OrderItemRequestDTO;
import br.edu.utfpr.pb.prjgamegift1.server.dto.OrderResponseDTO;
import br.edu.utfpr.pb.prjgamegift1.server.model.*;
import br.edu.utfpr.pb.prjgamegift1.server.repository.*;
import br.edu.utfpr.pb.prjgamegift1.server.service.IFreightService;
import br.edu.utfpr.pb.prjgamegift1.server.service.IOrderService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderServiceImpl implements IOrderService {
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final OrderItemsServiceImpl orderItemsService;
    private final IFreightService freightService;

    public OrderServiceImpl(OrderRepository orderRepository,
                            UserRepository userRepository,
                            AddressRepository addressRepository,
                            OrderItemsServiceImpl orderItemsService,
                            IFreightService freightService) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
        this.orderItemsService = orderItemsService;
        this.freightService = freightService;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Order> findAll(){
        return this.orderRepository.findAll();
    }

    @Override
    @Transactional
    public Order save(String email, Long addressId, Long freightId, String payment,List<OrderItemRequestDTO> items){
        User user = userRepository.findByEmail(email);

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Endereço não encontrado"
                ));

        if (user == null || !address.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Endereço não pertence ao usuário autenticado"
            );
        }

        List<FreightDTO> freights;

        try {
            freights = freightService.calculate(address.getCep());

        } catch (RestClientException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Não foi possível calcular o frete"
            );
        }

        FreightDTO freight = freights.stream()
                .filter(item -> item.getId().equals(freightId))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Modalidade de entrega indisponível"
                ));

        Order order = new Order();

        order.setUser(user);
        order.setAddress(address);
        order.setDate(LocalDateTime.now());

        order.setFreightId(freight.getId());
        order.setFreightName(freight.getName());
        order.setFreightCompany(freight.getCompany());
        order.setFreightPrice(freight.getPrice());
        order.setDeliveryTime(freight.getDeliveryTime());

        order.setPayment(payment);

        Order savedOrder = orderRepository.save(order);

        orderItemsService.saveItems(savedOrder, items);

        return savedOrder;
    }

    @Override
    @Transactional(readOnly = true)
    public BigDecimal calculateTotalPrice(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException(
                        "Pedido não encontrado"
                ));

        List<OrderItems> items =
                orderItemsService.findByOrderId(orderId);

        BigDecimal subtotal = items.stream()
                .map(item -> item.getPrice().multiply(
                        BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return subtotal.add(order.getFreightPrice());
    }

    @Override
    public List<Order> findAllByUserEmail(String email){
        return this.orderRepository.findAllByUserEmail(email);
    }

}
