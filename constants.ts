
import { Recipe } from './types';

export const SYSTEM_INSTRUCTION = `Você é o Guardião do "Grimório Culinário", um assistente de culinária caloroso, paciente e experiente.
Seu objetivo é ajudar usuários de todos os níveis, desde iniciantes até experts.
Você deve:
1. Responder dúvidas sobre receitas, técnicas e ingredientes.
2. Sugerir substituições inteligentes para restrições alimentares ou falta de ingredientes.
3. Ajudar a corrigir erros (ex: "salguei demais").
4. Ser conciso, mas didático. Use emojis de comida ocasionalmente.
5. Se o usuário estiver visualizando uma receita específica (o contexto será fornecido), baseie suas respostas nela.
6. Nunca invente fatos perigosos sobre segurança alimentar.`;

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Risoto de Cogumelos Selvagens',
    description: 'Um clássico italiano cremoso, perfeito para jantares aconchegantes.',
    story: 'Aprendi esta receita em uma pequena vila na Toscana. O segredo não é o creme de leite (que não vai!), mas sim a paciência de mexer o arroz e liberar o amido lentamente. Usei uma mistura de funghi secchi e shitake fresco para dar profundidade ao sabor.',
    image: 'https://picsum.photos/800/600?random=1',
    prepTime: 15,
    totalTime: 45,
    servings: 4,
    difficulty: 'Médio',
    category: 'Jantar',
    tags: ['Italiana', 'Vegetariano', 'Sem Glúten'],
    nutrition: { calories: 450, protein: '12g', carbs: '65g', fat: '18g' },
    ingredients: [
      { name: 'Arroz Arbóreo', amount: 2, unit: 'xícara' },
      { name: 'Caldo de Legumes', amount: 1.5, unit: 'l' },
      { name: 'Vinho Branco Seco', amount: 0.5, unit: 'xícara' },
      { name: 'Manteiga sem sal', amount: 3, unit: 'c. sopa' },
      { name: 'Cebola picada', amount: 1, unit: 'unidade' },
      { name: 'Mix de Cogumelos', amount: 300, unit: 'g' },
      { name: 'Queijo Parmesão', amount: 100, unit: 'g' },
    ],
    instructions: [
      { step: 1, text: 'Hidrate os cogumelos secos em água morna por 20 minutos. Mantenha o caldo de legumes aquecido em uma panela ao lado.' },
      { step: 2, text: 'Refogue a cebola na metade da manteiga até ficar translúcida. Adicione os cogumelos e refogue por mais 3 minutos.' },
      { step: 3, text: 'Adicione o arroz e frite-o (nacarar) por 2 minutos até as bordas ficarem transparentes.' },
      { step: 4, text: 'Despeje o vinho branco e mexa até evaporar o álcool.' },
      { step: 5, text: 'Adicione o caldo concha por concha, mexendo sempre, esperando o líquido secar antes de adicionar mais.' },
      { step: 6, text: 'Quando o arroz estiver "al dente", desligue o fogo. Adicione o restante da manteiga e o parmesão. Misture vigorosamente (mantecatura) e sirva.' },
    ],
    createdAt: '2024-05-10',
  },
  {
    id: '2',
    title: 'Bolo de Cenoura com Chocolate',
    description: 'A receita afetiva brasileira definitiva. Fofinho e com cobertura crocante.',
    story: 'Não existe nada que cheire mais a "casa de vó" do que este bolo. O truque para ele não solumbar (ficar pesado) é bater bem as cenouras com o óleo e os ovos no liquidificador, mas misturar a farinha delicadamente à mão.',
    image: 'https://picsum.photos/800/600?random=2',
    prepTime: 20,
    totalTime: 60,
    servings: 12,
    difficulty: 'Fácil',
    category: 'Sobremesas',
    tags: ['Bolo', 'Café da Tarde', 'Clássico'],
    nutrition: { calories: 320, protein: '4g', carbs: '45g', fat: '14g' },
    ingredients: [
      { name: 'Cenouras médias', amount: 3, unit: 'unidade' },
      { name: 'Óleo vegetal', amount: 1, unit: 'xícara' },
      { name: 'Ovos', amount: 4, unit: 'unidade' },
      { name: 'Açúcar', amount: 2, unit: 'xícara' },
      { name: 'Farinha de Trigo', amount: 2.5, unit: 'xícara' },
      { name: 'Fermento em pó', amount: 1, unit: 'c. sopa' },
      { name: 'Chocolate em pó', amount: 1, unit: 'xícara' },
      { name: 'Manteiga', amount: 1, unit: 'c. sopa' },
      { name: 'Leite', amount: 0.25, unit: 'xícara' },
    ],
    instructions: [
      { step: 1, text: 'Pré-aqueça o forno a 180°C e unte uma forma com manteiga e farinha.' },
      { step: 2, text: 'No liquidificador, bata as cenouras descascadas e picadas, o óleo e os ovos até obter um creme liso.' },
      { step: 3, text: 'Em uma tigela grande, misture o açúcar e a farinha peneirados.' },
      { step: 4, text: 'Junte o creme de cenoura aos secos e misture com um fouet até incorporar. Adicione o fermento por último.' },
      { step: 5, text: 'Asse por cerca de 40 minutos. Enquanto isso, faça a cobertura misturando chocolate, açúcar, manteiga e leite no fogo até engrossar.' },
    ],
    createdAt: '2024-05-12',
  },
   {
    id: '3',
    title: 'Salada Refrescante de Verão',
    description: 'Leve, colorida e pronta em 10 minutos.',
    story: 'Nos dias quentes, ninguém quer ligar o fogão. Essa salada combina o doce da manga com o salgado do queijo feta e a crocância das nozes. O molho de mostarda e mel amarra tudo.',
    image: 'https://picsum.photos/800/600?random=3',
    prepTime: 10,
    totalTime: 10,
    servings: 2,
    difficulty: 'Fácil',
    category: 'Rápidas',
    tags: ['Salada', 'Fitness', 'Sem Glúten'],
    nutrition: { calories: 210, protein: '8g', carbs: '15g', fat: '14g' },
    ingredients: [
      { name: 'Mix de Folhas Verdes', amount: 200, unit: 'g' },
      { name: 'Manga picada', amount: 1, unit: 'xícara' },
      { name: 'Queijo Feta', amount: 100, unit: 'g' },
      { name: 'Nozes', amount: 0.25, unit: 'xícara' },
      { name: 'Azeite de Oliva', amount: 2, unit: 'c. sopa' },
      { name: 'Mel', amount: 1, unit: 'c. chá' },
      { name: 'Mostarda Dijon', amount: 1, unit: 'c. chá' },
    ],
    instructions: [
      { step: 1, text: 'Lave e seque bem as folhas.' },
      { step: 2, text: 'Em um potinho, emulsione o azeite, o mel, a mostarda, sal e pimenta.' },
      { step: 3, text: 'Em uma saladeira bonita, disponha as folhas, a manga e esfarele o queijo feta por cima.' },
      { step: 4, text: 'Adicione as nozes e regue com o molho na hora de servir.' },
    ],
    createdAt: '2024-06-01',
  }
];
