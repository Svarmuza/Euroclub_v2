'use client';

import { useState } from 'react';
import BookingModal from '@/components/BookingModal';
import DesktopHome from './DesktopHome';
import MobileHome from './MobileHome';
import VideoModal from './VideoModal';

export default function NatasaHomePage() {
    const [bookingOpen, setBookingOpen] = useState(false);
    const [videoOpen, setVideoOpen] = useState(false);

    return (
        <>
            <DesktopHome
                onOpenBooking={() => setBookingOpen(true)}
                onOpenVideo={() => setVideoOpen(true)}
            />
            <MobileHome
                onOpenBooking={() => setBookingOpen(true)}
                onOpenVideo={() => setVideoOpen(true)}
            />
            <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
            <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
        </>
    );
}
