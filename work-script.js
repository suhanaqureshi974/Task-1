const videoData = [
    { id: "1ONPqKX8t3o", title: "The Night Billie Eilish Took Over the Grammys | Inside Her Historic 5-Award Sweep", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "eHK17mbhLK4", title: "The Interview That Made the World Fall in Love With Billie Eilish", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "O16LUo0-yWo", title: "The Billie Eilish Performance That Left Even Her Critics Speechless", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "FZEy5-BGQ_g", title: "The Music Video That Made Billie Eilish a Global Icon | Story Behind the Viral Masterpiece", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "5jF6ucEBzfM", title: "Red Storm Rising | Chapter 9: The Ocean Becomes a Battlefield | Epic Naval Warfare", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "gX8Tc83UjPI", title: "Red Storm Rising | Chapter 7: Initial Observations | The War Begins", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "uE-HxBQN4Vc", title: "Red Storm Rising | Chapter 8: World War III Ignites in the Skies", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "wJbpb7plKUg", title: "Red Storm Rising Shadow Strike: The Secret War Begins", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "4ZMHuzbbNHE", title: "Red Storm Rising | Chapter 11: Drums of War in Ukraine", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "TWGIMJebdAI", title: "Red Storm Rising | Chapter 10: The Last Hours Of Peace", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "2YWqxnEKWB4", title: "Red Storm Rising | Chapter 12: Shadows in the Atlantic", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "v4-JuxqkAA8", title: "Red Storm Rising | Chapter 13: Hunters and Hunted | The Silent War Beneath the Waves", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "QASK6LO5B_c", title: "Red Storm Rising | Chapter 14: No Second Chances | Hunters in the Deep", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "gt2GvXs_-0A", title: "Red Storm Rising | Chapter 15: The Dance of the Vampires | Convoys Under Siege", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "blNuP8SpAks", title: "Red Storm Rising | Chapter 16: The Cost of Survival – NATO’s Lifeline Under Fire", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "HuEq3e2k7Lw", title: "Red Storm Rising | Chapter 18: The Fall of Iceland – The Sky Over Keflavík Burns", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "mko8fziU4cI", title: "Red Storm Rising | Chapter 19: The Invasion of Iceland – The Frozen Battlefield", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "h4dtf76GBWs", title: "Red Storm Rising | Chapter 20: The Silent Killer Strikes", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "bM5ygFksyQ4", title: "Red Storm Rising | Chapter 21: Eyes on the Radar", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "QLqaJDwkIoA", title: "Red Storm Rising | Chapter 22: Echoes in the Deep |The War Beneath the Waves", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "IWewxAJma8I", title: "Tom Clancy's Red Storm Rising | Chapter 23: The Fall Of Iceland", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "gcLou-qXHgU", title: "Red Storm Rising | Chapter 24: Shadows Over Iceland", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "IEbRv5D0Dbo", title: "Red Storm Rising | Chapter 25: NATO Strikes Back", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "qpJPKyu699s", title: "Red Storm Rising | Chapter 26: No Turning Back", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "pBots31a6ok", title: "Red Storm Rising | Chapter 27: Tremors In Moscow", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "7vG4bC3LgBc", title: "Red Storm Rising | Chapter 28: The Turning Point", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "csFQzwIVNjw", title: "Red Storm Rising | Chapter 30: The Pressure Tightens", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "aQ8H0LQBewE", title: "Red Storm Rising | Chapter 31: DEMONS | The Ice, The Fire & The Cost of War", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "SmHZ_lbRR1w", title: "Red Storm Rising | Chapter 32: New Faces, Deadly Decisions", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "QjaJ0vl_x9c", title: "Collision Course | Contact Under Fire : Red Storm Rising – Chapter 33", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" },
    { id: "fy3HJ9j6t9I", title: "Red Storm Rising | Epic Aerial Combat Showdown! CHAPTER 35 – Time on Target", desc: "AI Scripting & Voiceover | AI Clip Generation | SFX & Transitions | Video Merging & Visual Effects" }
];

function initWork() {
    const wrapper = document.getElementById('yt-wrapper');
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('modalIframe');

    videoData.forEach(video => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <div class="doc-card" onclick="openPopup('${video.id}')">
                <div class="thumb-box">
                    <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}">
                </div>
                <div class="work-info" style="padding: 15px;">
                    <h3 style="color:#fff; margin:0 0 5px; font-size:1rem; line-height:1.3; height: 2.6em; overflow: hidden;">${video.title}</h3>
                    <p style="color:#00d4ff; margin:0; font-size:11px;">${video.desc}</p>
                </div>
            </div>
        `;
        wrapper.appendChild(slide);
    });

    const swiper = new Swiper('.yt-slider', {
        slidesPerView: 1,
        spaceBetween: 25,
        loop: true,
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        pagination: { el: '.swiper-pagination', clickable: true },
        breakpoints: {
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 }
        }
    });
    

    window.openPopup = (id) => {
        iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
        modal.style.display = 'flex'; 
        document.body.style.overflow = 'hidden'; 
    };

    window.closePopup = () => {
        modal.style.display = 'none';
        iframe.src = "";
        document.body.style.overflow = 'auto'; 
    };

    document.getElementById('closeModal').onclick = closePopup;
    window.onclick = (e) => { if (e.target == modal) closePopup(); };
}

document.addEventListener('DOMContentLoaded', initWork);