import React, { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [translated, setTranslated] = useState('');
  const [error, setError] = useState('');
  const [toLang, setToLang] = useState('es');

  async function translateText() {
    try {
      const url = `https://free-google-translator.p.rapidapi.com/external-api/free-google-translator?from=en&to=${toLang}&query=${encodeURIComponent(text)}`;
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-rapidapi-host': 'free-google-translator.p.rapidapi.com',
          'x-rapidapi-key': 'ef5de23717mshe7d9ac68f5d8dc8p150d5djsnc45e270c7291',
        }
        // No body needed
      };
      const response = await fetch(url, options);
      const data = await response.json();
      console.log('API response:', data); // Log the full response for debugging
      if (data.translated_text) {
        setTranslated(data.translated_text);
        setError('');
      } else if (data.translatedText) {
        setTranslated(data.translatedText);
        setError('');
      } else if (data.error) {
        setTranslated('');
        setError(`Translation failed: ${data.error}`);
      } else {
        setTranslated('');
        setError('Translation failed.');
      }
    } catch (err) {
      setError('Translation failed. Try again later.');
      setTranslated('');
      console.error('Fetch error:', err);
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Translator</h1>
      <textarea
        className="border p-2 w-full mb-4"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to translate..."
      />
      <div className="mb-4">
        <label htmlFor="toLang" className="mr-2">Translate to:</label>
        <select
          id="toLang"
          value={toLang}
          onChange={e => setToLang(e.target.value)}
          className="border p-1"
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="it">Italian</option>
          <option value="ru">Russian</option>
          <option value="zh-CN">Chinese (Simplified)</option>
          <option value="ja">Japanese</option>
          {/* Add more languages as needed */}
        </select>
      </div>
      <button
        onClick={translateText}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Translate
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
      {translated && <p className="mt-4 p-2 bg-gray-100 rounded">{translated}</p>}
    </div>
  );
}
