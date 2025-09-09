import{GoogleGenerativeAI,HarmCategory,HarmBlockThreshold,} from '@google/generative-ai';

const MODEL = 'gemini-1.5-flash'; 
const API_KEY = 'AIzaSyCDez_ovq0G5GljEAuXLFPvWNotOuc04GI';

async function runPrompt(prompt){
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({model:MODEL})
const generationConfig = {  
  temperature:0.9,
  topK:1,
  topP:1,
  maxOutputTokens:2048,
};

const safetySettings =[ {
  category: HarmCategory.HARM_CATEGORY_HARASSMENT,
  threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
},
{
  category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
  threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
},
{
  category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
  threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
},
{
  category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
  threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
},
];
const chat = model.startChat({
  generationConfig,
  safetySettings,
  history:[
  ],
});

const result = await chat.sendMessage(prompt);
const response = result.response;
const text = await response.text();
console.log(text);
return response.text();
}

export default runPrompt;