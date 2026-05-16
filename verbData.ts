export interface BilliardBall {
  id: string;
  label: string;
  value: string;
  isIrregular: boolean;
  translation: string;
}

export interface SentenceChallenge {
  id: string;
  sentence: string; 
  answer: string;
  translation: string;
  options: string[];
}

export interface IrregularVerb {
  verb: string;
  participle: string;
  translation: string;
}

export interface Level {
  id: string;
  title: string;
  description: string;
  type: 'pool-shot' | 'theory' | 'tournament';
  status: 'locked' | 'available' | 'completed';
}

export const GOR_POOL_DATA = {
  levels: [
    { id: '1', title: 'Haber-ի Վարպետ', description: 'Ճիշտ օժանդակ բայը', type: 'pool-shot', status: 'available' },
    { id: '2', title: 'Անկանոն Գնդակներ', description: 'Գտիր անկանոն ձևերը', type: 'pool-shot', status: 'available' },
    { id: '3', title: 'Չեմպիոնի Քյու', description: 'Ամբողջացրու նախադասությունը', type: 'tournament', status: 'available' },
  ] as Level[],

  haber: [
    { label: 'Yo', value: 'he' },
    { label: 'Tú', value: 'has' },
    { label: 'Él/Ella', value: 'ha' },
    { label: 'Nosotros', value: 'hemos' },
    { label: 'Vosotros', value: 'habéis' },
    { label: 'Ellos/Ellas', value: 'han' },
  ],

  irregulars: [
    { verb: 'Hacer', participle: 'Hecho', translation: 'Արել' },
    { verb: 'Decir', participle: 'Dicho', translation: 'Ասել' },
    { verb: 'Ver', participle: 'Visto', translation: 'Տեսել' },
    { verb: 'Escribir', participle: 'Escrito', translation: 'Գրել' },
    { verb: 'Abrir', participle: 'Abierto', translation: 'Բացել' },
    { verb: 'Poner', participle: 'Puesto', translation: 'Դնել' },
    { verb: 'Volver', participle: 'Vuelto', translation: 'Վերադառնալ' },
    { verb: 'Romper', participle: 'Roto', translation: 'Կոտրել' },
    { verb: 'Morir', participle: 'Muerto', translation: 'Մեռնել' },
    { verb: 'Cubrir', participle: 'Cubierto', translation: 'Ծածկել' },
  ] as IrregularVerb[],

  sentences: [
    {
      id: 's1',
      sentence: 'Hoy yo ___ (comer) paella.',
      answer: 'he comido',
      translation: 'Այսօր ես պաելյա եմ կերել:',
      options: ['he comido', 'has comido', 'he comer', 'ha comido']
    },
    {
      id: 's2',
      sentence: '¿___ (ver) tú la película?',
      answer: 'Has visto',
      translation: 'Տեսե՞լ ես դու ֆիլմը:',
      options: ['Has visto', 'He visto', 'Has ver', 'Ha visto']
    },
    {
      id: 's3',
      sentence: 'Nosotros ___ (hacer) la tarea.',
      answer: 'hemos hecho',
      translation: 'Մենք արել ենք տնայինը:',
      options: ['hemos hecho', 'hemos hacedo', 'han hecho', 'he hecho']
    },
    {
      id: 's4',
      sentence: 'Ellos ___ (volver) a casa.',
      answer: 'han vuelto',
      translation: 'Նրանք վերադարձել են տուն:',
      options: ['han vuelto', 'han volvido', 'hemos vuelto', 'ha vuelto']
    },
    {
      id: 's5',
      sentence: 'María ___ (escribir) una carta.',
      answer: 'ha escrito',
      translation: 'Մարիան նամակ է գրել:',
      options: ['ha escrito', 'ha escribido', 'he escrito', 'han escrito']
    },
    {
      id: 's6',
      sentence: 'El perro de mi vecino ___ (morir) ayer.',
      answer: 'ha muerto',
      translation: 'Իմ հարևանի շունը այսօր (նկատի ունենք անցյալի այս փուլը) մեռել է:',
      options: ['ha muerto', 'ha morido', 'ha muertoer', 'he muerto']
    },
    {
      id: 's7',
      sentence: '¿Qué ___ (decir) tú?',
      answer: 'has dicho',
      translation: 'Ի՞նչ ես դու ասել:',
      options: ['has dicho', 'has decido', 'he dicho', 'ha dicho']
    },
    {
      id: 's8',
      sentence: 'Nosotros ___ (abrir) la ventana.',
      answer: 'hemos abierto',
      translation: 'Մենք բացել ենք պատուհանը:',
      options: ['hemos abierto', 'hemos abrido', 'han abierto', 'ha abierto']
    }
  ] as SentenceChallenge[]
};
