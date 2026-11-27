-- import.sql - GameGift Store
-- Catálogo de 20 jogos do pacote GameGift_20_jogos_PC_PNG_kit.zip.
-- Imagens: copie a pasta games gerada pelo kit para client/public/games.
-- Preços, descrições e categorias são DADOS DEMONSTRATIVOS, não valores oficiais.
-- Destinado a H2 em memória com tabelas criadas pelas entidades JPA.
-- Se o banco for recriado, os IDs começarão em 1 na ordem abaixo.

-- Esta versão pressupõe que Product NÃO possui o campo clickCount.

-- =========================================================
-- CATEGORIAS
-- =========================================================
INSERT INTO tb_category (name) VALUES ('Ação');
INSERT INTO tb_category (name) VALUES ('RPG');
INSERT INTO tb_category (name) VALUES ('Indie');
INSERT INTO tb_category (name) VALUES ('Estratégia');
INSERT INTO tb_category (name) VALUES ('Esportes');
INSERT INTO tb_category (name) VALUES ('Terror');
INSERT INTO tb_category (name) VALUES ('Simulação');
INSERT INTO tb_category (name) VALUES ('Corrida');
INSERT INTO tb_category (name) VALUES ('Aventura');

-- =========================================================
-- PRODUTOS (20)
-- Product.category -> @ManyToOne
-- =========================================================
-- 01 | ACE COMBAT 8: WINGS OF THEVE
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('ACE COMBAT 8: WINGS OF THEVE', 'Combates aéreos intensos em uma experiência de ação para PC.', 299.90, '/games/ace-combat-8.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 02 | Gears of War: E-Day
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Gears of War: E-Day', 'Jogo de ação e ficção científica com batalhas e campanha narrativa.', 299.90, '/games/gears-of-war-e-day.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 03 | Clive Barker's Hellraiser: Revival
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Clive Barker''s Hellraiser: Revival', 'Experiência de terror com atmosfera sombria e sobrevivência.', 179.90, '/games/hellraiser-revival.png', (SELECT id FROM tb_category WHERE name = 'Terror'));
-- 04 | Planet Zoo 2
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Planet Zoo 2', 'Simulação de construção e administração de parques de animais.', 199.90, '/games/planet-zoo-2.png', (SELECT id FROM tb_category WHERE name = 'Simulação'));
-- 05 | Castlevania: Belmont's Curse
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Castlevania: Belmont''s Curse', 'Aventura de ação com exploração e combates em cenários sombrios.', 179.90, '/games/castlevania-belmonts-curse.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 06 | Warhammer 40,000: Boltgun 2
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Warhammer 40,000: Boltgun 2', 'Tiro em primeira pessoa ambientado no universo de Warhammer 40,000.', 129.90, '/games/warhammer-boltgun-2.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 07 | Call of Duty: Modern Warfare 4
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Call of Duty: Modern Warfare 4', 'Jogo de tiro com missões militares e combates de alta intensidade.', 349.90, '/games/call-of-duty-mw4.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 08 | Phantom Blade Zero
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Phantom Blade Zero', 'Jogo de ação com combates corpo a corpo e ambientação oriental.', 259.90, '/games/phantom-blade-zero.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 09 | STAR WARS: Galactic Racer
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('STAR WARS: Galactic Racer', 'Jogo de corrida inspirado no universo de Star Wars.', 189.90, '/games/star-wars-galactic-racer.png', (SELECT id FROM tb_category WHERE name = 'Corrida'));
-- 10 | Queen's Domain
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Queen''s Domain', 'Jogo de aventura para PC com exploração e desafios.', 89.90, '/games/queens-domain.png', (SELECT id FROM tb_category WHERE name = 'Aventura'));
-- 11 | Star Trek: Outposts Unknown
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Star Trek: Outposts Unknown', 'Jogo de estratégia com ambientação no universo de Star Trek.', 149.90, '/games/star-trek-outposts-unknown.png', (SELECT id FROM tb_category WHERE name = 'Estratégia'));
-- 12 | over the hill
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('over the hill', 'Experiência de direção e exploração por trilhas e terrenos difíceis.', 69.90, '/games/over-the-hill.png', (SELECT id FROM tb_category WHERE name = 'Corrida'));
-- 13 | Zombies Aren't Real
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Zombies Aren''t Real', 'Jogo independente para PC com temática de zumbis.', 39.90, '/games/zombies-arent-real.png', (SELECT id FROM tb_category WHERE name = 'Indie'));
-- 14 | Football Manager 27
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Football Manager 27', 'Simulador de gerenciamento de equipes e competições de futebol.', 249.90, '/games/football-manager-27.png', (SELECT id FROM tb_category WHERE name = 'Esportes'));
-- 15 | Casualties: Unknown
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Casualties: Unknown', 'Jogo para PC com desafios de combate e sobrevivência.', 99.90, '/games/casualties-unknown.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 16 | Melvor Idle 2: A RuneScape Adventure
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Melvor Idle 2: A RuneScape Adventure', 'RPG incremental com progressão de habilidades e atividades.', 69.90, '/games/melvor-idle-2.png', (SELECT id FROM tb_category WHERE name = 'RPG'));
-- 17 | Booster Pack Heroes
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Booster Pack Heroes', 'Jogo independente com heróis e elementos de coleção.', 39.90, '/games/booster-pack-heroes.png', (SELECT id FROM tb_category WHERE name = 'Indie'));
-- 18 | Dungeonbound
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Dungeonbound', 'Aventura de fantasia em masmorras com batalhas e recompensas.', 99.90, '/games/dungeonbound.png', (SELECT id FROM tb_category WHERE name = 'RPG'));
-- 19 | Godzilla: Destroy All Monsters Melee Remastered
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('Godzilla: Destroy All Monsters Melee Remastered', 'Jogo de combate com monstros gigantes inspirado em Godzilla.', 129.90, '/games/godzilla-melee-remastered.png', (SELECT id FROM tb_category WHERE name = 'Ação'));
-- 20 | 9 Kings
INSERT INTO tb_product (name, description, price, url_image, category_id) VALUES ('9 Kings', 'Jogo de estratégia com construção de reinos e decisões táticas.', 59.90, '/games/9-kings.png', (SELECT id FROM tb_category WHERE name = 'Estratégia'));

-- =========================================================
-- USUÁRIOS
-- As senhas atendem ao @Pattern atual: minúscula, maiúscula e número.
-- =========================================================
-- INSERT INTO tb_user (name, password, email) VALUES ('Tiago Deon', 'Senha123', 'tiago@email.com');
-- INSERT INTO tb_user (name, password, email) VALUES ('Ana Silva', 'Senha123', 'ana@email.com');
-- INSERT INTO tb_user (name, password, email) VALUES ('Carlos Souza', 'Senha123', 'carlos@email.com');

-- =========================================================
-- ENDEREÇOS
-- Address.user -> @ManyToOne
-- O primeiro usuário possui dois endereços para testar o requisito.
-- =========================================================
-- INSERT INTO tb_address (user_id, street, complement, cep) VALUES ((SELECT id FROM tb_user WHERE email = 'tiago@email.com'), 'Rua das Flores, 120', 'Apartamento 12', '85501-000');
-- INSERT INTO tb_address (user_id, street, complement, cep) VALUES ((SELECT id FROM tb_user WHERE email = 'tiago@email.com'), 'Avenida Brasil, 450', 'Casa', '85502-100');
-- INSERT INTO tb_address (user_id, street, complement, cep) VALUES ((SELECT id FROM tb_user WHERE email = 'ana@email.com'), 'Rua Paraná, 85', 'Bloco B', '85503-200');
-- INSERT INTO tb_address (user_id, street, complement, cep) VALUES ((SELECT id FROM tb_user WHERE email = 'carlos@email.com'), 'Rua Curitiba, 300', 'Casa 2', '85504-300');

-- =========================================================
-- PEDIDOS
-- Order.user -> @ManyToOne
-- Order.address -> @ManyToOne
-- A entidade usa LocalDate, portanto a data é gravada como yyyy-MM-dd.
-- =========================================================
-- INSERT INTO tb_order (date, usuario_id, address_id) VALUES ('2026-10-01', (SELECT id FROM tb_user WHERE email = 'tiago@email.com'), (SELECT id FROM tb_address WHERE street = 'Rua das Flores, 120'));
-- INSERT INTO tb_order (date, usuario_id, address_id) VALUES ('2026-10-02', (SELECT id FROM tb_user WHERE email = 'tiago@email.com'), (SELECT id FROM tb_address WHERE street = 'Avenida Brasil, 450'));
-- INSERT INTO tb_order (date, usuario_id, address_id) VALUES ('2026-10-03', (SELECT id FROM tb_user WHERE email = 'ana@email.com'), (SELECT id FROM tb_address WHERE street = 'Rua Paraná, 85'));
-- INSERT INTO tb_order (date, usuario_id, address_id) VALUES ('2026-10-05', (SELECT id FROM tb_user WHERE email = 'carlos@email.com'), (SELECT id FROM tb_address WHERE street = 'Rua Curitiba, 300'));

-- =========================================================
-- ITENS DOS PEDIDOS
-- OrderItems.order -> @ManyToOne
-- OrderItems.product -> @ManyToOne
-- Agora um pedido pode ter vários itens e o mesmo produto pode aparecer
-- em pedidos diferentes.
-- =========================================================
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-01' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'tiago@email.com')), (SELECT id FROM tb_product WHERE name = 'Gears of War: E-Day'), 299.90, 1);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-01' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'tiago@email.com')), (SELECT id FROM tb_product WHERE name = 'Planet Zoo 2'), 199.90, 2);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-02' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'tiago@email.com')), (SELECT id FROM tb_product WHERE name = 'ACE COMBAT 8: WINGS OF THEVE'), 299.90, 1);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-02' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'tiago@email.com')), (SELECT id FROM tb_product WHERE name = '9 Kings'), 59.90, 1);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-03' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'ana@email.com')), (SELECT id FROM tb_product WHERE name = 'Star Trek: Outposts Unknown'), 149.90, 1);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-05' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'carlos@email.com')), (SELECT id FROM tb_product WHERE name = 'Football Manager 27'), 249.90, 1);
-- INSERT INTO tb_order_items (order_id, product_id, price, quantity) VALUES ((SELECT id FROM tb_order WHERE date = '2026-10-05' AND usuario_id = (SELECT id FROM tb_user WHERE email = 'carlos@email.com')), (SELECT id FROM tb_product WHERE name = 'over the hill'), 69.90, 2);
