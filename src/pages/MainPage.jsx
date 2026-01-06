import React from 'react';

const MainPage = () => {
    return (
        <div 
        style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                backgroundImage: 'url(https://img.pikbest.com/wp/202344/grainy-dark-green-abstract-background-design-with-a-texture_9921754.jpg!w700wp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            
                  
            }}
        >
         <span
                    style={{
                        backgroundColor: '#f0fff0',
                        border: '3px solid #7cbf7c', 
                        borderRadius: '20px',        
                        padding: '30px 60px',        
                        fontSize: '70px',
                        color: 'purple',
                        display: 'inline-block'
                    }}
                >
                    Компания "SmartHorizon"
                </span>
         
        </div>
    );
};
export default MainPage;
