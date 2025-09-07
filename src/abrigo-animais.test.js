import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Rejeita brinquedo inválido', () => {
    const r = new AbrigoAnimais().encontraPessoas('RATO,FIDGET', 'BOLA', 'Rex');
    expect(r.erro).toBe('Brinquedo inválido');
    expect(r.lista).toBeFalsy();
  });

  test('Rejeita brinquedo duplicado (pessoa 1)', () => {
    const r = new AbrigoAnimais().encontraPessoas('RATO,RATO', 'BOLA', 'Rex');
    expect(r.erro).toBe('Brinquedo inválido');
  });

  test('Rejeita brinquedo duplicado (pessoa 2)', () => {
    const r = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'BOLA,BOLA', 'Rex');
    expect(r.erro).toBe('Brinquedo inválido');
  });

  test('Rejeita animal duplicado na ordem', () => {
    const r = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Rex');
    expect(r.erro).toBe('Animal inválido');
  });

  test('Gato aceita subsequência com interleaves (Mimi)', () => {
    // Extras precisam ser válidos (sem X/Y/Z)
    const r = new AbrigoAnimais().encontraPessoas('CAIXA,BOLA,SKATE,LASER,NOVELO', 'NOVELO', 'Mimi');
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual(['Mimi - pessoa 1']);
  });

  test('Gatos não dividem brinquedos por pessoa', () => {
    // P1 serviria para Mimi (BOLA,LASER) e Fofo (BOLA,RATO,LASER),
    // mas como os brinquedos do gato não podem ser “reusados” pela mesma pessoa,
    // Fofo deve ir para o abrigo. P2 não ajuda para gatos.
    const r = new AbrigoAnimais().encontraPessoas(
      'BOLA,CAIXA,LASER,RATO',
      'CAIXA',
      'Mimi,Fofo'
    );
    expect(r.lista).toEqual(['Fofo - abrigo', 'Mimi - pessoa 1']); // ordem alfabética
  });

test('Empate: ambos podem adotar Rex → abrigo', () => {
  const r = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA',                 
    'LASER,RATO,CAIXA,BOLA',     
    'Rex'
  );
  expect(r.erro).toBeFalsy();
  expect(r.lista).toEqual(['Rex - abrigo']);

});


  test('Capacidade: pessoa 1 atinge 3; o 4º vai para o abrigo', () => {
    // Garanta subsequência para 3 bichos:
    // - Bebe (LASER,RATO,BOLA) -> índices 0,1,2
    // - Rex  (RATO,BOLA)       -> também existe
    // - Bola (CAIXA,NOVELO)    -> 3,4
    // Zero seria o 4º e vai para o abrigo.
    const r = new AbrigoAnimais().encontraPessoas(
      'LASER,RATO,BOLA,CAIXA,NOVELO',
      'SKATE',
      'Rex,Bola,Bebe,Zero'
    );
    expect(r.lista).toEqual([
      'Bebe - pessoa 1',
      'Bola - pessoa 1',
      'Rex - pessoa 1',
      'Zero - abrigo'
    ]); // ordem alfabética
  });

  test('Loco sozinho, mesmo com SKATE e RATO mas sem companhia → abrigo', () => {
    const r = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'BOLA', 'Loco');
    expect(r.lista).toEqual(['Loco - abrigo']);
  });

  test('Loco com companhia por pessoa: P1 adota Mimi e depois Loco', () => {
    const r = new AbrigoAnimais().encontraPessoas(
      'BOLA,CAIXA,LASER,SKATE,RATO', // P1 tem os dois de Loco e consegue Mimi
      'NOVELO',
      'Mimi,Loco'
    );
    expect(r.lista).toEqual(['Loco - pessoa 1', 'Mimi - pessoa 1']); // ordem alfabética
  });

  test('Loco: ambos têm companhia e os brinquedos → abrigo', () => {
    const r = new AbrigoAnimais().encontraPessoas(
      // P1 adota Rex (RATO,BOLA) e tem SKATE
      'RATO,BOLA,SKATE',
      // P2 adota Bola (CAIXA,NOVELO) e tem SKATE+RATO
      'CAIXA,NOVELO,SKATE,RATO',
      'Rex,Bola,Loco'
    );
    expect(r.lista).toEqual([
      'Bola - pessoa 2',
      'Loco - abrigo',
      'Rex - pessoa 1'
    ]); // ordem alfabética
  });

  test('Normaliza espaços e case nas entradas', () => {
    const r = new AbrigoAnimais().encontraPessoas(
      '  rato ,  bola  ',
      '  RATO ,   NOVELO ',
      ' Rex ,  Fofo '
    );
    // Mesmo resultado do exemplo do enunciado
    expect(r.lista).toEqual(['Fofo - abrigo', 'Rex - pessoa 1']);
  });

});
