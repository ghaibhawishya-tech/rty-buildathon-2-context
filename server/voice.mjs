import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
export async function generateVoice(text, client=new ElevenLabsClient({apiKey:process.env.ELEVENLABS_API_KEY})) {
 if(typeof text!=='string'||text.trim().length<2||text.length>300)throw new Error('Narration must be 2–300 characters.');
 const voice=process.env.ELEVENLABS_VOICE_ID||'JBFqnCBsd6RMkjVDRZzb';
 const stream=await client.textToSpeech.convert(voice,{text,modelId:'eleven_multilingual_v2',outputFormat:'mp3_44100_128',voiceSettings:{stability:0.48,similarityBoost:0.75}});
 const chunks=[];let size=0;for await(const chunk of stream){size+=chunk.length;if(size>5_000_000)throw new Error('Voice result too large.');chunks.push(Buffer.from(chunk))}return Buffer.concat(chunks);
}
