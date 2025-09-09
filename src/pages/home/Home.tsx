import React from 'react';

function Home() {
  return (
    <>
      <div
        style={{
          backgroundColor: '#312e81',
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            color: 'white',
            width: '100%',
            maxWidth: '1280px',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: '1rem',
                paddingBottom: '1rem',
              }}
            >
              <h2
                style={{
                  fontSize: '3rem',
                  fontWeight: 'bold',
                }}
              >
                Seja Bem Vindo!
              </h2>
              <p
                style={{
                  fontSize: '1.25rem',
                }}
              >
                Expresse aqui seus pensamentos e opiniões
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  borderRadius: '0.5rem',
                  backgroundColor: 'white',
                  border: '2px solid white',
                  padding: '0.5rem 1rem',
                }}
              >
                Nova Postagem
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src="https://i.imgur.com/fyfriov.png"
                alt="Imagem Pagina Home"
                style={{
                  width: '66%',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;