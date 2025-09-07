class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Lista de animais e seus brinquedos favoritos
    const animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    // Lista de brinquedos válidos
    const brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

    // Função para verificar duplicados
    function temDuplicados(arr) {
      if (!arr || arr.length === 0) return false;
      return new Set(arr).size !== arr.length;
    }

    // Parse entradas
    const brinquedos1 = (brinquedosPessoa1 ? brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase()) : []);
    const brinquedos2 = (brinquedosPessoa2 ? brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase()) : []);
    const ordem = (ordemAnimais ? ordemAnimais.split(',').map(a => a.trim()) : []);

    // Validação de animais
    if (temDuplicados(ordem) || ordem.some(a => !(a in animais))) {
      return { erro: 'Animal inválido' };
    }

    // Validação de brinquedos
    if (temDuplicados(brinquedos1) || temDuplicados(brinquedos2) ||
      brinquedos1.some(b => !brinquedosValidos.includes(b)) ||
      brinquedos2.some(b => !brinquedosValidos.includes(b))) {
      return { erro: 'Brinquedo inválido' };
    }

    // Função para verificar se brinquedos favoritos aparecem como subsequência (ordem respeitada, intercalando outros)
    function ehSubsequencia(favoritos, brinquedosPessoa) {
      let idx = 0;
      for (let i = 0; i < brinquedosPessoa.length && idx < favoritos.length; i++) {
        if (brinquedosPessoa[i] === favoritos[idx]) {
          idx++;
        }
      }
      return idx === favoritos.length;
    }

    // Lógica especial para Loco
    function locoAdotavel(brinquedosPessoa, companhia) {
      return brinquedosPessoa.includes('SKATE') && brinquedosPessoa.includes('RATO') && companhia;
    }

    // Contador de animais adotados por cada pessoa
    let adotados1 = 0;
    let adotados2 = 0;
    let listaAdocao = [];
    let gatoToys1 = new Set();
    let gatoToys2 = new Set();
    let destinos = {};

    // Processa na ordem recebida
    for (let animal of ordem) {
      const info = animais[animal];
      let pode1 = false, pode2 = false;

      if (animal === 'Loco') {
        // Loco: companhia por pessoa, ordem dos brinquedos não importa
        pode1 = (brinquedos1.includes('SKATE') && brinquedos1.includes('RATO') && adotados1 > 0 && adotados1 < 3);
        pode2 = (brinquedos2.includes('SKATE') && brinquedos2.includes('RATO') && adotados2 > 0 && adotados2 < 3);
      } else {
        // Matching subsequência para todos
        pode1 = ehSubsequencia(info.brinquedos, brinquedos1);
        pode2 = ehSubsequencia(info.brinquedos, brinquedos2);

        // Se for gato, checa se brinquedos já usados
        if (info.tipo === 'gato') {
          // Pessoa 1
          if (pode1) {
            for (let toy of info.brinquedos) {
              if (gatoToys1.has(toy)) {
                pode1 = false;
                break;
              }
            }
          }
          // Pessoa 2
          if (pode2) {
            for (let toy of info.brinquedos) {
              if (gatoToys2.has(toy)) {
                pode2 = false;
                break;
              }
            }
          }
        }
        // Capacidade
        if (adotados1 >= 3) pode1 = false;
        if (adotados2 >= 3) pode2 = false;
      }

      // Empate: ambos podem
      if (pode1 && pode2) {
        destinos[animal] = 'abrigo';
      } else if (pode1) {
        destinos[animal] = 'pessoa 1';
        adotados1++;
        if (info.tipo === 'gato') {
          for (let toy of info.brinquedos) gatoToys1.add(toy);
        }
      } else if (pode2) {
        destinos[animal] = 'pessoa 2';
        adotados2++;
        if (info.tipo === 'gato') {
          for (let toy of info.brinquedos) gatoToys2.add(toy);
        }
      } else {
        destinos[animal] = 'abrigo';
      }
    }

    // Monta lista final ordenada alfabeticamente
    listaAdocao = ordem.slice().sort().map(animal => `${animal} - ${destinos[animal]}`);
    return { lista: listaAdocao };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
