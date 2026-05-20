import { useState, useEffect } from 'react';
import { QUESTIONS, BLOCKS, ROLES } from './questions.js';
import './App.css';

function App() {
  // Navigation & View States
  const [view, setView] = useState('welcome'); // welcome | survey | success
  const [selectedRole, setSelectedRole] = useState(null); // gerente | jefe | lider
  const [participantName, setParticipantName] = useState('');
  const [currentBlock, setCurrentBlock] = useState(1);
  
  // Data State
  const [answers, setAnswers] = useState({});
  const [startTime, setStartTime] = useState(null);
  const [duration, setDuration] = useState(0); // in seconds
  
  const [responses, setResponses] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Timer to measure interview duration
  useEffect(() => {
    let interval = null;
    if (view === 'survey' && startTime) {
      interval = setInterval(() => {
        setDuration(Math.round((Date.now() - startTime) / 1000));
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [view, startTime]);

  // Load responses from Google Sheets to disable cards
  const loadResponses = async () => {
    try {
      const url = import.meta.env.VITE_GOOGLE_SHEETS_URL;
      if (!url) {
        console.warn("No VITE_GOOGLE_SHEETS_URL configured.");
        return;
      }
      
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        // Expecting { roles: ["Regional Applied AI Manager", ...] }
        if (data.roles) {
           setResponses(data.roles.map(r => ({ role: r })));
        }
      }
    } catch (err) {
      console.error("Error cargando respuestas:", err);
    }
  };

  useEffect(() => {
    loadResponses();
  }, []);

  const handleStartSurvey = (roleId) => {
    setParticipantName(ROLES[roleId].personName);
    setSelectedRole(roleId);
    setAnswers({});
    setCurrentBlock(1);
    setStartTime(Date.now());
    setDuration(0);
    setView('survey');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Get list of questions for the selected role in the current block
  const getBlockQuestions = () => {
    if (!selectedRole) return [];
    return QUESTIONS.filter(q => 
      q.block === currentBlock && 
      (q.role.includes('todos') || q.role.includes(selectedRole))
    );
  };

  // Get total questions for the selected role across all blocks
  const getTotalQuestionsForRole = () => {
    if (!selectedRole) return 0;
    return QUESTIONS.filter(q => 
      q.role.includes('todos') || q.role.includes(selectedRole)
    ).length;
  };

  // Get count of answered questions for the selected role
  const getAnsweredQuestionsCount = () => {
    if (!selectedRole) return 0;
    const roleQuestions = QUESTIONS.filter(q => 
      q.role.includes('todos') || q.role.includes(selectedRole)
    );
    return roleQuestions.filter(q => answers[q.id] && answers[q.id].trim().length > 0).length;
  };

  const handleNextBlock = () => {
    if (currentBlock < 4) {
      setCurrentBlock(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleSubmitSurvey();
    }
  };

  const handlePrevBlock = () => {
    if (currentBlock > 1) {
      setCurrentBlock(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitSurvey = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const url = import.meta.env.VITE_GOOGLE_SHEETS_URL;
      if (!url) {
        setError('Error: Falta configurar la URL de Google Sheets en el portal.');
        setSubmitting(false);
        return;
      }

      // Convert answers to a highly readable text block for the Google Sheet cell
      let readableAnswers = "";
      const roleQuestions = QUESTIONS.filter(q => q.role.includes('todos') || q.role.includes(selectedRole));
      roleQuestions.forEach(q => {
         readableAnswers += `[${q.id}] ${q.text}\nRespuesta: ${answers[q.id] || 'No contestada / Vacía'}\n\n`;
      });

      const payload = {
        role: ROLES[selectedRole].name,
        name: participantName,
        duration: `${Math.floor(duration / 60)}m ${duration % 60}s`,
        answers: readableAnswers
      };

      // Use text/plain to avoid CORS preflight restrictions in Google Apps Script
      await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload)
      });

      // Assuming success if fetch doesn't throw a network error (typical for no-cors / GAS post setups)
      setView('success');
    } catch (err) {
      console.error(err);
      setError('Error de red: No se pudo enviar el formulario a la nube.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = selectedRole 
    ? Math.round((getAnsweredQuestionsCount() / getTotalQuestionsForRole()) * 100) 
    : 0;

  return (
    <div className="app-container">
      {/* HEADER SECTION */}
      <header>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.05em', color: '#fff' }}>
            GRUPO 3C <span style={{ color: 'var(--primary-cyan)', fontWeight: 400 }}>| AI Applied Team</span>
          </h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Investigación de Ciberseguridad e IA</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="unitec-tag">UNITEC TFG</span>
        </div>
      </header>

      {/* VIEW: WELCOME SCREEN */}
      {view === 'welcome' && (
        <main className="animate-fade-in">
          <div className="hero-section">
            <h1>Evaluación de Riesgos de Ciberseguridad en IA</h1>
            <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: 'var(--text-secondary)' }}>
              Instrumento de Recolección de Datos Cualitativos para Trabajo Final de Graduación (TFG)<br/>
              <strong>Maestría en Gestión de Tecnologías de la Información — UNITEC</strong>
            </p>
          </div>

          <div className="glass-card" style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary-cyan)' }}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              Ficha Técnica y Declaración de Confidencialidad
            </h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'justify' }}>
              Estimado participante, esta encuesta forma parte de la tesis de investigación titulada 
              <em> "Evaluación de Riesgos de Ciberseguridad en el Uso de Inteligencia Artificial Generativa y Propuesta de Marco de Seguridad para el Desarrollo de Software en una Empresa Multinacional en Honduras, C.A."</em>, 
              sustentada por el investigador Mario José Cruz Salgado.
            </p>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'justify' }}>
              Toda la información recolectada será tratada bajo estricta <strong>confidencialidad</strong> y de forma totalmente <strong>anónima</strong> para fines exclusivamente académicos. La duración estimada es de 45 a 60 minutos. Agradecemos su honestidad y apertura al responder a profundidad cada consulta.
            </p>
          </div>

          <h2 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '1.5rem' }}>¿Cuál es tu rol en el equipo?</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '0.9rem' }}>
            Selecciona tu rol correspondiente para comenzar el cuestionario adaptado a tus funciones específicas.
          </p>

          <div className="role-grid">
            {/* Gerente */}
            <div 
              className={`role-card ${responses.some(r => r.role === ROLES.gerente.name) ? 'role-card-disabled' : ''}`} 
              onClick={() => !responses.some(r => r.role === ROLES.gerente.name) && handleStartSurvey('gerente')} 
              id="role-gerente"
            >
              <div>
                <div className="role-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3>{ROLES.gerente.name}</h3>
                <p style={{ color: 'var(--primary-cyan)', marginBottom: '0.5rem', fontWeight: 600 }}>{ROLES.gerente.personName}</p>
                <p>{ROLES.gerente.desc}</p>
              </div>
              <span style={{ fontSize: '0.8rem', color: responses.some(r => r.role === ROLES.gerente.name) ? 'var(--text-muted)' : 'var(--primary-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '1rem' }}>
                {responses.some(r => r.role === ROLES.gerente.name) ? 'Entrevista Completada' : 'Comenzar Entrevista'}
                {!responses.some(r => r.role === ROLES.gerente.name) && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>}
              </span>
            </div>

            {/* Jefe de Desarrollo */}
            <div 
              className={`role-card ${responses.some(r => r.role === ROLES.jefe.name) ? 'role-card-disabled' : ''}`} 
              onClick={() => !responses.some(r => r.role === ROLES.jefe.name) && handleStartSurvey('jefe')} 
              id="role-jefe"
            >
              <div>
                <div className="role-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
                </div>
                <h3>{ROLES.jefe.name}</h3>
                <p style={{ color: 'var(--primary-cyan)', marginBottom: '0.5rem', fontWeight: 600 }}>{ROLES.jefe.personName}</p>
                <p>{ROLES.jefe.desc}</p>
              </div>
              <span style={{ fontSize: '0.8rem', color: responses.some(r => r.role === ROLES.jefe.name) ? 'var(--text-muted)' : 'var(--primary-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '1rem' }}>
                {responses.some(r => r.role === ROLES.jefe.name) ? 'Entrevista Completada' : 'Comenzar Entrevista'}
                {!responses.some(r => r.role === ROLES.jefe.name) && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>}
              </span>
            </div>

            {/* Líder de AI Integrations */}
            <div 
              className={`role-card ${responses.some(r => r.role === ROLES.lider.name) ? 'role-card-disabled' : ''}`} 
              onClick={() => !responses.some(r => r.role === ROLES.lider.name) && handleStartSurvey('lider')} 
              id="role-lider"
            >
              <div>
                <div className="role-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/><rect x="6" y="10" width="12" height="6" rx="2"/></svg>
                </div>
                <h3>{ROLES.lider.name}</h3>
                <p style={{ color: 'var(--primary-cyan)', marginBottom: '0.5rem', fontWeight: 600 }}>{ROLES.lider.personName}</p>
                <p>{ROLES.lider.desc}</p>
              </div>
              <span style={{ fontSize: '0.8rem', color: responses.some(r => r.role === ROLES.lider.name) ? 'var(--text-muted)' : 'var(--primary-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '1rem' }}>
                {responses.some(r => r.role === ROLES.lider.name) ? 'Entrevista Completada' : 'Comenzar Entrevista'}
                {!responses.some(r => r.role === ROLES.lider.name) && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>}
              </span>
            </div>
          </div>
        </main>
      )}

      {/* VIEW: SURVEY PROCESS */}
      {view === 'survey' && selectedRole && (
        <main className="animate-fade-in">
          {/* Progress Header */}
          <div className="progress-container">
            <div className="progress-header">
              <span>Cuestionario para: <strong>{ROLES[selectedRole].name} ({participantName})</strong></span>
              <span>Progreso: {progressPercent}% ({getAnsweredQuestionsCount()} de {getTotalQuestionsForRole()} preguntas)</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Tiempo transcurrido: {formatTime(duration)}
            </div>
          </div>

          <div className="glass-card">
            {/* Block information */}
            <span className="block-title">BLOQUE {currentBlock} DE 4</span>
            <h2 className="block-desc">{BLOCKS[currentBlock].title}</h2>
            
            <div className="alert-banner">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <div style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                <strong>Objetivo del bloque:</strong> {BLOCKS[currentBlock].objective}<br/>
                <strong>Variable de estudio:</strong> <span style={{ color: 'var(--primary-cyan)' }}>{BLOCKS[currentBlock].variable}</span>
              </div>
            </div>

            {/* Questions container */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {getBlockQuestions().map((q, index) => (
                <div key={q.id} className="question-container" id={`q-container-${q.id}`}>
                  <div className="question-header">
                    <span className="question-number">{q.id.replace('P', '')}</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span className="question-text">{q.text}</span>
                      {!q.role.includes('todos') && (
                        <div>
                          <span className="question-role-badge">Pregunta de Rol Específico</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <textarea 
                      className="form-textarea"
                      placeholder="Escribe tu respuesta con el mayor nivel de detalle posible..."
                      value={answers[q.id] || ''}
                      onChange={(e) => handleInputChange(q.id, e.target.value)}
                      id={`textarea-${q.id}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="button-row">
              <button 
                className="btn btn-secondary" 
                onClick={handlePrevBlock}
                disabled={currentBlock === 1}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                Atrás
              </button>

              {error && (
                <div style={{ color: 'var(--accent-red)', fontSize: '0.85rem', display: 'flex', alignItems: 'center' }}>
                  {error}
                </div>
              )}

              <button 
                className="btn btn-primary" 
                onClick={handleNextBlock}
                disabled={submitting}
              >
                {currentBlock === 4 ? (submitting ? 'Enviando a Google Sheets...' : 'Finalizar y Guardar') : 'Siguiente Bloque'}
                {currentBlock < 4 && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                )}
              </button>
            </div>
          </div>
        </main>
      )}

      {/* VIEW: SUCCESS SCREEN */}
      {view === 'success' && (
        <main className="animate-fade-in" style={{ textAlign: 'center' }}>
          <div className="glass-card" style={{ maxWidth: '600px', margin: '3rem auto', padding: '3.5rem 2.5rem' }}>
            <div style={{ width: '64px', height: '64px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifycontent: 'center', margin: '0 auto 2rem auto', color: 'var(--accent-green)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #fff 40%, var(--accent-green) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ¡Entrevista Completada!
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Muchas gracias, <strong>{participantName}</strong>, por tu valioso tiempo e información proporcionada para este proyecto de graduación.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '2.5rem', lineHeight: '1.5' }}>
              Tus respuestas han sido enviadas de forma segura y confidencial a la nube de la investigación. Ahora puedes cerrar esta ventana.
            </p>
            <button 
              className="btn btn-secondary" 
              onClick={() => { setView('welcome'); setParticipantName(''); setSelectedRole(null); loadResponses(); }}
              id="return-home-btn"
            >
              Volver al Menú Principal
            </button>
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer>
        <p>Universidad Tecnológica Centroamericana (UNITEC) — Maestría en Gestión de TI</p>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margintop: '0.25rem' }}>
          Tesis: Riesgos de Ciberseguridad en IA Generativa | Investigador: Mario Cruz Salgado © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
