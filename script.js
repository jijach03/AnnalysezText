function analyzeText() {
 const text = document.getElementById('textInput').value;
 if (!text.trim()) {
 alert('tapez ici le texte');
 return;
 }
 const Mots = text.match(/\b\w+\b/g) || [];
 const MotCount = Mots.length;
 const charCount = text.length;
 const phrase = text.split(/[.!?]+/).filter(ph => ph.trim().length > 0);
 const phraseCount = phrase.length;
 document.getElementById('MotCount').textContent = MotCount;
 document.getElementById('charCount').textContent = charCount;
 document.getElementById('phraseCount').textContent = phraseCount;
 document.getElementById('results').style.display ='block';}