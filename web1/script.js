document.addEventListener('DOMContentLoaded', () => {
    const videoGrid = document.getElementById('videoGrid');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Sample Data
    const videos = [
        {
            id: 1,
            title: "Cinematic Nature High Quality",
            thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "12:45",
            views: "1.2M views",
            date: "2 days ago",
            category: "4k"
        },
        {
            id: 2,
            title: "Urban Filmmaking Guide",
            thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "08:20",
            views: "856K views",
            date: "1 week ago",
            category: "hd"
        },
        {
            id: 3,
            title: "Abstract Art Motion 4K",
            thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "05:15",
            views: "2.1M views",
            date: "3 days ago",
            category: "4k"
        },
        {
            id: 4,
            title: "Tech Reviews 2024",
            thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "15:30",
            views: "500K views",
            date: "5 hours ago",
            category: "hd"
        },
        {
            id: 5,
            title: "Music Video Production",
            thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "04:12",
            views: "3.4M views",
            date: "1 month ago",
            category: "4k"
        },
        {
            id: 6,
            title: "Gaming Setup Tour",
            thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "10:05",
            views: "900K views",
            date: "2 weeks ago",
            category: "hd"
        },
        {
            id: 7,
            title: "Travel Vlog: Japan",
            thumbnail: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "20:00",
            views: "1.5M views",
            date: "4 days ago",
            category: "4k"
        },
        {
            id: 8,
            title: "Cooking Masterclass",
            thumbnail: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            duration: "18:30",
            views: "600K views",
            date: "1 day ago",
            category: "hd"
        }
    ];

    function renderVideos(videoList) {
        if (!videoGrid) return; // Exit if not on home page
        videoGrid.innerHTML = '';
        videoList.forEach(video => {
            const card = document.createElement('div');
            card.classList.add('video-card');
            card.onclick = () => window.location.href = `watch.html?id=${video.id}`;
            card.innerHTML = `
                <div class="thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <span class="duration">${video.duration}</span>
                </div>
                <div class="card-info">
                    <h3>${video.title}</h3>
                    <div class="meta">
                        <span>${video.views}</span>
                        <span>${video.date}</span>
                    </div>
                </div>
            `;
            videoGrid.appendChild(card);
        });
    }

    // Logic for Watch Page
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = parseInt(urlParams.get('id'));

    if (videoId) {
        const currentVideo = videos.find(v => v.id === videoId);

        if (currentVideo) {
            document.title = `${currentVideo.title} - StreamHub`;

            const titleEl = document.getElementById('videoTitle');
            const viewsEl = document.getElementById('videoViews');
            const dateEl = document.getElementById('videoDate');
            const player = document.getElementById('mainVideoPlayer');

            if (titleEl) titleEl.textContent = currentVideo.title;
            if (viewsEl) viewsEl.textContent = currentVideo.views;
            if (dateEl) dateEl.textContent = currentVideo.date;
            // Update video source here if you have real video files
            // player.src = currentVideo.videoUrl; 

            // Render Recommendations
            const recommendationList = document.getElementById('recommendationList');
            if (recommendationList) {
                const recommendations = videos.filter(v => v.id !== videoId);
                recommendations.forEach(video => {
                    const recCard = document.createElement('div');
                    recCard.classList.add('recommendation-card');
                    recCard.onclick = () => window.location.href = `watch.html?id=${video.id}`;
                    recCard.innerHTML = `
                        <div class="thumb">
                            <img src="${video.thumbnail}" alt="${video.title}">
                            <span class="duration" style="position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.8); color: white; padding: 0 4px; font-size: 0.7rem;">${video.duration}</span>
                        </div>
                        <div class="info">
                            <h4>${video.title}</h4>
                            <span>${video.views}</span>
                        </div>
                    `;
                    recommendationList.appendChild(recCard);
                });
            }
        }
    } else {
        // Initial Render for Home Page
        renderVideos(videos);
    }

    // Filter Functionality
    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');
                if (filter === 'all') {
                    renderVideos(videos);
                } else {
                    const filtered = videos.filter(v => v.category === filter);
                    renderVideos(filtered);
                }
            });
        });
    }

    // Search Functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = videos.filter(v => v.title.toLowerCase().includes(term));
            renderVideos(filtered);
        });
    }
});
