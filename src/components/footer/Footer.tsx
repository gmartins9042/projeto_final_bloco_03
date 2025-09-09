
import { GithubLogoIcon, LinkedinLogoIcon, WhatsappLogoIcon } from '@phosphor-icons/react';

function Footer() {
    return (
        <>
            <footer className="flex justify-center bg-red-500 text-white">
                <div className="container flex flex-col items-center py-4">
                    <p className='text-xl font-bold'>
                        <span>Farmácia Martins© 2025</span>
                    </p>
                    <p className='text-lg'>Acesse nossas redes sociais</p>
                    <div className='flex gap-2'>
                        <LinkedinLogoIcon size={48} weight='bold' />
                        <GithubLogoIcon size={48} weight='bold' />
                        <WhatsappLogoIcon size={48} weight='bold' />
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer