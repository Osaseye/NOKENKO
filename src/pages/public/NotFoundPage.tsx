import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/common/Button';

export const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className='flex flex-col min-h-screen bg-[#f6f7f8] text-[#0e171b] font-display'>
            <Navbar />
            <main className='flex-grow flex flex-col items-center justify-center p-6 text-center mt-16'>
                <div className='size-32 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-8 border border-primary/20 shadow-sm'>
                    <span className='material-symbols-outlined text-6xl'>location_off</span>
                </div>
                <h1 className='text-5xl md:text-7xl font-bold tracking-tight text-[#0e171b] mb-4'>404</h1>
                <h2 className='text-2xl md:text-3xl font-bold text-[#20333b] mb-4'>Page Not Found</h2>
                <p className='text-[#4e7f97] mb-10 max-w-lg text-lg'>
                    The page you are looking for doesn't exist, has been moved, or you don't have permission to access it.
                </p>
                <div className='flex flex-col sm:flex-row gap-4'>
                    <Button variant='outline' onClick={() => navigate(-1)} className='min-w-[140px]'>
                        Go Back
                    </Button>
                    <Button variant='primary' onClick={() => navigate('/')} className='min-w-[140px]'>
                        Return Home
                    </Button>
                </div>
            </main>
            <Footer />
        </div>
    );
};
