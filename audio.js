
export async function decodeAudioFile(file){
    
    const audioContext = new AudioContext();
    const arrayBuffer = await file.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

    console.log('Duration:', audioBuffer.duration);
    console.log('Sample rate:', audioBuffer.sampleRate);
}
    
