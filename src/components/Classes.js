import React from 'react';
import API from '../utils/gasClient';
import { useState, useEffect } from 'react';

const Classes = () => {

  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await API.getSpreadsheetData('classes');
        if (response.data && response.data.length > 0) {
          setClasses(response.data);
        }
      } catch (error) {
        console.error('Erro ao carregar classes:', error);
      }
    };
    fetchClasses();
  }, []);
  

  return (
    <section id="classes" className="classes">
      <div className="container">
        <div className="section-header">
          <h2>Modalidades</h2>
          <p>Conheça nossas modalidades de dança</p>
        </div>
      
        
        <div className="classes-grid">
          {classes.map((danceClass, index) => {
            let classType = 'class-individual';
            let typeLabel = 'Dança individual';
            
            if (danceClass.type === 'casal') {
              classType = 'class-casal';
              typeLabel = 'Dança a dois';
            } else if (danceClass.type === 'grupo de estudos') {
              classType = 'class-grupo';
              typeLabel = 'Grupo de estudos';
            }
            
            return (
              <div key={index} className={`class-card ${classType}`}>
                <div className="class-type-badge">
                  {typeLabel}
                </div>
                <h3>{danceClass.title}</h3>
                <p>{danceClass.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Classes;
