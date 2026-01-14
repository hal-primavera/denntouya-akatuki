document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Video Playlist Logic
    const heroVideo = document.getElementById('hero-video');
    const heroFallback = document.querySelector('.hero-image-fallback');

    // Playlist array - update these paths if file names change
    const playlist = [
        'media/video_earring.mp4',
        'media/video_necklace.mp4',
        'media/video_pierce.mp4'
    ];

    let currentVideoIndex = 0;

    if (heroVideo) {
        // Function to load and play the next video
        const playNextVideo = () => {
            currentVideoIndex = (currentVideoIndex + 1) % playlist.length;
            heroVideo.src = playlist[currentVideoIndex];
            heroVideo.play().catch(e => console.log("Auto-play blocked or failed:", e));
        };

        // Initialize first video
        heroVideo.src = playlist[0];

        // When video ends, play next
        heroVideo.addEventListener('ended', playNextVideo);

        // Handle playback start to manage fallback
        heroVideo.addEventListener('play', () => {
            heroVideo.style.transition = 'opacity 1s';
            heroVideo.style.opacity = '1';
            if (heroFallback) {
                heroFallback.style.transition = 'opacity 1s';
                heroFallback.style.opacity = '0';
            }
        });

        // Ensure initial play
        heroVideo.play().catch(e => {
            console.log("Initial autoplay failed:", e);
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const siteNav = document.querySelector('.site-nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            siteNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Scrollytelling Logic
    const steps = document.querySelectorAll('.step');
    const videos = document.querySelectorAll('.scrolly-video');

    if (steps.length > 0 && videos.length > 0) {
        // Observer for switching videos based on scroll position
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetId = entry.target.dataset.target;

                    // Switch active class
                    videos.forEach(video => {
                        if (video.id === targetId) {
                            video.classList.add('active');
                            // Ensure it plays
                            video.play().catch(e => console.log("Play error:", e));
                        } else {
                            video.classList.remove('active');
                            // Pause hidden videos for performance
                            video.pause();
                        }
                    });
                }
            });
        }, {
            root: null,
            threshold: 0.6, // Trigger when 60% of the step is visible
            rootMargin: "0px"
        });

        steps.forEach(step => scrollObserver.observe(step));
    }
});
