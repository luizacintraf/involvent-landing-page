import React from 'react';
import API from '../utils/gasClient';
import { useState, useEffect } from 'react';

const Classes = () => {

  const [classes, setClasses] = useState([
    {
      title: 'Forró',
      description: 'O ritmo mais popular do Nordeste! Aprenda os passos básicos e evoluções do forró tradicional e universitário.',
      icon: '🎵',
      type: 'casal'
    },
    {
      title: 'Hip Hop',
      description: 'Street dance com atitude! Aulas que trabalham coordenação, ritmo e estilo urbano.',
      icon: '🔥',
      type: 'individual'
    },
    {
      title: 'Samba de Gafieira',
      description: 'A elegância do samba carioca! Aprenda a ginga e os passos clássicos do samba de gafieira.',
      icon: '💃',
      type: 'casal'
    },
    {
      title: 'Bolero',
      description: 'O ritmo romântico por excelência! Perfeito para casais que querem dançar com elegância.',
      icon: '💕',
      type: 'casal'
    },
    {
      title: 'Sertanejo Universitário',
      description: 'O ritmo que conquistou o Brasil! Aprenda os passos do sertanejo universitário e vanera paulista.',
      icon: '🎸',
      type: 'casal'
    },
    {
      title: 'Zouk',
      description: 'A sensualidade do zouk! Um dos ritmos mais sensuais e elegantes da dança de salão.',
      icon: '💫',
      type: 'casal'
    }
  ]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await API.getSpreadsheetData('classes');
        if (response.data && response.data.length > 0) {
          setClasses(response.data);
        }
      } catch (error) {
        console.log('Usando dados de fallback para classes');
      }
    };
    fetchClasses();
  }, []);
  

  return (
    <section id="classes" className="classes">
      <div className="container">
        <div className="section-header">
          <h2>Modalidades</h2>
          <p>Escolha uma ou mais modalidades e comece a dançar agora mesmo</p>
        </div>
      
        
        <div className="classes-grid">
          {classes.map((danceClass, index) => (
            <div key={index} className={`class-card ${danceClass.type === 'casal' ? 'class-casal' : 'class-individual'}`}>
              <div className="class-type-badge">
                {danceClass.type === 'casal' ? 'Dança a dois' : 'Dança individual'}
              </div>
              <h3>{danceClass.title}</h3>
              <p>{danceClass.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;
