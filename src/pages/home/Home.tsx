function Home() {

    return (
        <>
            <section className="bg-red-300 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            Seja Bem Vindo!
                        </h2>
                        <p className='text-xl'>
                            Farmácia Martins - Sua saúde em primeiro lugar.
                        </p>

                        <div className="flex justify-around gap-4">
                            
                        </div>
                    </div>

                    <div className="flex justify-center ">
                        <img
                            src="https://static.vecteezy.com/system/resources/previews/000/608/133/original/vector-pharmacy-with-pharmacist-and-client-in-counter.jpg"
                            alt="Imagem Página Home"
                            className='w-2/3'
                        />
                    </div>
                </div>
            </section>

            
        </>
    )
}

export default Home