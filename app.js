// === 中日发音教练 — App Logic ===

let mediaRecorder = null;
let audioChunks = [];
let DEEPSEEK_API_KEY = '';

// ====== Render Sound Cards ======
function renderCards(direction, containerId) {
  const data = PRONUNCIATION_DATA[direction];
  const container = document.getElementById(containerId);
  
  let html = '';
  data.pairs.forEach(pair => {
    const stars = '★'.repeat(pair.difficulty) + '☆'.repeat(5 - pair.difficulty);
    
    html += `<div class="sound-card" data-id="${pair.id}">
      <div class="sound-card-header" onclick="toggleCard(this)">
        <div>
          <h3>${pair.title}</h3>
          <span class="sound-card-category">${pair.category}</span>
          <span class="difficulty-stars">${stars}</span>
        </div>
        <span style="font-size:1.2rem;color:var(--text-muted);">▶</span>
      </div>
      <div class="sound-card-body">
        <p class="desc">${pair.description}</p>
        
        <div class="example-pairs">
          ${pair.examples.map(ex => `
            <div class="example-item">
              <div>
                <div class="example-word">${ex.word}</div>
                <div class="example-tip">${ex.tip}</div>
              </div>
              <div>
                <div class="example-ipa">${ex.ipa}</div>
                <div class="example-meaning">${ex.meaning}</div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="tongue-box">${pair.tonguePosition}</div>
        <div class="practice-box">${pair.practiceTip}</div>
      </div>
    </div>`;
  });
  
  container.innerHTML = html;
}

function toggleCard(header) {
  const card = header.parentElement;
  card.classList.toggle('open');
  const arrow = header.querySelector('span:last-child');
  arrow.textContent = card.classList.contains('open') ? '▼' : '▶';
}

// ====== Practice Section ======
function populatePracticeSelects() {
  const directionSelect = document.getElementById('practice-direction');
  const pairSelect = document.getElementById('practice-pair');
  
  function updatePairs() {
    const direction = directionSelect.value;
    const data = PRONUNCIATION_DATA[direction];
    pairSelect.innerHTML = data.pairs.map(p => 
      `<option value="${p.id}">${p.title}</option>`
    ).join('');
    updatePracticeTarget();
  }
  
  directionSelect.addEventListener('change', updatePairs);
  pairSelect.addEventListener('change', updatePracticeTarget);
  updatePairs();
}

function updatePracticeTarget() {
  const direction = document.getElementById('practice-direction').value;
  const pairId = document.getElementById('practice-pair').value;
  const data = PRONUNCIATION_DATA[direction];
  const pair = data.pairs.find(p => p.id === pairId);
  
  if (pair && pair.examples[0]) {
    document.getElementById('target-text').textContent = pair.examples[0].word;
    document.getElementById('target-ipa').textContent = pair.examples[0].ipa;
  }
}

// ====== Recording ======
document.getElementById('record-btn').addEventListener('click', async () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    stopRecording();
    return;
  }
  
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      const playback = document.getElementById('playback');
      playback.src = URL.createObjectURL(audioBlob);
      playback.style.display = 'block';
      
      document.getElementById('record-btn').classList.remove('recording');
      document.getElementById('record-text').textContent = '点击重新录音';
      document.getElementById('record-status').textContent = '✅ 录音完成！可回听或让AI分析';
      
      // Show analyze button
      showAnalyzeButton(audioBlob);
    };
    
    mediaRecorder.start();
    document.getElementById('record-btn').classList.add('recording');
    document.getElementById('record-text').textContent = '录音中...';
    document.getElementById('record-status').textContent = '🔴 正在录音...';
    document.getElementById('playback').style.display = 'none';
    document.getElementById('ai-result').style.display = 'none';
  } catch (err) {
    alert('无法访问麦克风：' + err.message);
  }
});

function stopRecording() {
  if (mediaRecorder) {
    mediaRecorder.stop();
    mediaRecorder.stream.getTracks().forEach(t => t.stop());
  }
}

function showAnalyzeButton() {
  const resultDiv = document.getElementById('ai-result');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <button class="analyze-btn" onclick="analyzePronunciation()" 
      style="padding:10px 24px;background:var(--accent);color:white;border:none;border-radius:8px;font-size:0.9rem;cursor:pointer;font-family:inherit;">
      🔍 AI 分析我的发音
    </button>
  `;
}

// ====== AI Analysis ======
async function analyzePronunciation() {
  const direction = document.getElementById('practice-direction').value;
  const pairId = document.getElementById('practice-pair').value;
  const data = PRONUNCIATION_DATA[direction];
  const pair = data.pairs.find(p => p.id === pairId);
  const targetText = document.getElementById('target-text').textContent;
  const targetIpa = document.getElementById('target-ipa').textContent;
  
  const apiKey = DEEPSEEK_API_KEY || prompt('请输入 DeepSeek API Key（免费注册 platform.deepseek.com）：');
  if (!apiKey) return;
  DEEPSEEK_API_KEY = apiKey;
  
  const resultDiv = document.getElementById('ai-result');
  resultDiv.innerHTML = '<p style="color:var(--text-muted);">⏳ AI 分析中...</p>';
  
  const prompt = `你是一位专业的语音学教练，精通中日双语发音对比。

学习方向：${direction === 'cn-jp' ? '中国人学日语发音' : '日本人学中文发音'}
发音难点：${pair.title}
目标单词：${targetText}
目标IPA：${targetIpa}
发音范畴：${pair.category}
已知舌位信息：${pair.tonguePosition}

用户已录制了自己的发音（录音已保存）。请基于这个发音难点，提供专业的发音分析和练习指导。

用中文回复，JSON格式：
{
  "common_errors": "用户最容易犯的发音错误（中文，2-3句）",
  "tongue_guide": "详细的舌位、口型、气流指导（中文，具体可操作）",
  "drill_suggestions": ["练习1", "练习2", "练习3"],
  "encouragement": "鼓励的话（中文）",
  "key_reminder": "最关键的1个提醒"
}`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 1500
      })
    });
    
    const respData = await response.json();
    const content = respData.choices[0].message.content;
    
    let result;
    try {
      const m = content.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, content];
      result = JSON.parse(m[1].trim());
    } catch(e) {
      result = { common_errors: content, tongue_guide: '', drill_suggestions: [], encouragement: '', key_reminder: '' };
    }
    
    resultDiv.innerHTML = `
      <h4 style="margin-bottom:12px;">🤖 AI 发音分析</h4>
      <div style="margin-bottom:12px;padding:12px;background:#fff3f3;border-radius:8px;">
        <strong>⚠️ 常见错误：</strong><br>${result.common_errors}
      </div>
      ${result.tongue_guide ? `<div style="margin-bottom:12px;padding:12px;background:#f0f4ff;border-radius:8px;">
        <strong>👅 舌位指导：</strong><br>${result.tongue_guide}
      </div>` : ''}
      ${result.drill_suggestions && result.drill_suggestions.length > 0 ? `<div style="margin-bottom:12px;padding:12px;background:#f0fff0;border-radius:8px;">
        <strong>🏋️ 练习建议：</strong><br>${result.drill_suggestions.map((d,i) => `${i+1}. ${d}`).join('<br>')}
      </div>` : ''}
      ${result.key_reminder ? `<div style="padding:12px;background:#fffff0;border-radius:8px;border-left:3px solid var(--warning);">
        <strong>🔑 关键提醒：</strong> ${result.key_reminder}
      </div>` : ''}
      ${result.encouragement ? `<p style="margin-top:12px;color:var(--accent);font-weight:500;">💪 ${result.encouragement}</p>` : ''}
    `;
    
  } catch (err) {
    resultDiv.innerHTML = `<p style="color:var(--accent-cn);">❌ 分析失败：${err.message}</p>`;
  }
}

// ====== Init ======
document.addEventListener('DOMContentLoaded', () => {
  renderCards('cn-jp', 'cn-jp-grid');
  renderCards('jp-cn', 'jp-cn-grid');
  populatePracticeSelects();
});
