import React from 'react';

const  Contact = () => {
    return(
        <div
        style={{  
              minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '40px 0',

            
                backgroundImage: 'url(https://img.freepik.com/free-photo/smooth-green-background_53876-108464.jpg?semt=ais_hybrid&w=740&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
          
          
      
           }}>
            <h1 
            style={{
              
                padding:'20px 60px',
                borderRadius:'20px',
                fontSize:'55px',
             
              
                
            }}>
                
                 <p style={{ margin: '10px 0' }}>
                    📍 <strong>Адрес:</strong> Ленина 165
                </p>

                <p style={{ margin: '10px 0' }}>
                    📞 <strong>Телефон:</strong>{' '}
                    <a
                        href="tel:+996996996996"
                        style={{ color: 'black', textDecoration: 'none' }}
                    >
                        +996 996 996 996
                    </a>
                </p>

                <p style={{ margin: '10px 0' }}>
                    📷{' '}
                    <a
                        href="https://instagram.com/smarthorizon.mb"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'black', textDecoration: 'none' }}
                    >
                        Instagram
                    </a>
                </p>

                <p style={{ margin: '10px 0' }}>
                    ✈️{' '}
                    <a
                        href="https://t.me/smarthorizon"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color:'black', textDecoration: 'none' }}
                    >
                        Telegram
                    </a>
                </p>
               

            </h1>
        </div>
    );
};
export default Contact;