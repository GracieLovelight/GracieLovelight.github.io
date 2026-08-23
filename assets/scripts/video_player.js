const media = document.querySelector("video");
const controls = document.querySelector(".controls");

const play = document.querySelector(".play");
const stop = document.querySelector(".stop");
const rwd = document.querySelector(".rwd");
const fwd = document.querySelector(".fwd");

const timerWrapper = document.querySelector(".timer");
const timer = document.querySelector(".timer span");
const timerBar = document.querySelector(".timer div");

media.removeAttribute("controls");

const urlParams = new URLSearchParams(window.location.search);

const rootUrl = window.location.origin;

const showControlsParam = urlParams.get('want_controls') || '1'; // Toggles On/Off the media controls using either the numbers "1" ("ON") or "0" (OFF)

const toggleControls = document.getElementById('toggleControls');

if (showControlsParam === '0') {
    toggleControls.classList.add('hidden');
    controls.classList.add('hidden');
    console.log('Toggled OFF the controls.');
} else {
    toggleControls.classList.remove('hidden');
    controls.classList.remove('hidden');
    controls.style.visibility = "visible";
    console.log('Toggled ON the controls.');
}

const autoPlayVal = urlParams.get('want_autoplay') || '0'; // Toggles On/Off autplaying the video using either the numbers "1" ("ON") or "0" (OFF)

const video = document.getElementById('selectedVideo');

if (autoPlayVal === '1') {
	video.autoplay = true;
	video.muted = true; // Most browsers require muting to auto-play
	video.playsInline = true;
	video.play().catch(error => {
        console.log("Auto-play blocked by browser:", error);
    });
    console.log('Toggled ON autoplay.');
} else {
	video.autoplay = false;
	video.pause();
    console.log('Toggled OFF autoplay.');
}

const loopValue = urlParams.get('want_loop') || '0'; // Toggles On/Off looping the video using either the numbers "1" ("ON") or "0" (OFF)

if (loopValue === '1') {
	video.loop = true;
    console.log('Video looping has been toggled ON.');
} else if (loopValue === '0') {
	video.loop = false;
    console.log('Video looping has been toggled OFF.');
}

const scrollValue = urlParams.get('want_scrolling') || '1'; // Toggles On/Off scrolling using either the numbers "1" ("ON") or "0" (OFF)

if (scrollValue === '0') {
    document.body.classList.add('toggle-scrolling');
    console.log('Scrolling has been toggled OFF.');
} else {
    document.body.classList.remove('toggle-scrolling');
    console.log('Scrolling has been toggled ON.');
}

const videoKey = urlParams.get('video') || 'obs_default'; // Swaps the video's source.

const currentSeason = urlParams.get('current_season') || 'sizzle_season'; // Swaps between Seasons.

if (urlParams.has('video') && urlParams.get('video').includes(' ')) {
    const cleanValue = urlParams.get('video').replaceAll(' ', '_');
    urlParams.set('video', cleanValue);
    console.log("Updated value:", cleanValue);
}

const seasonMapName = {
	'fresh_season': 'Spring',
	'sizzle_season': 'Summer',
	'drizzle_season': 'Autumn',
    'chill_season': 'Winter',
};

// Map the custom string value to an actual video file URL
const videoMap = {
	'intro': 'intro',
	'starting_soon': 'starting_soon',
	'intro_starting_soon': 'intro_plus_starting_soon',
    'brb_bathroom': 'bathroom_break/sizzle_season_bathroom_break',
    'brb_food': 'food_break/sizzle_season_food_break',
	'outro': 'outro_video',
    'obs_default': 'browser-source',
    'stinger_left': 'ink_transition_left',
    'stinger_right': 'ink_transition_right',
};

const videoMapDir = {
	'intro': 'assets/media/videos/brand_videos/intro/',
	'starting_soon': 'assets/media/videos/brand_videos/starting_soon_scene/',
	'intro_starting_soon': 'assets/media/videos/brand_videos/intro_starting_soon_scene/',
    'be_right_back': 'assets/media/videos/brand_videos/be_right_back/',
	'outro': 'assets/media/videos/brand_videos/outro/',
    'obs_default': 'https://obsproject.com/',
    'stinger_left': 'assets/media/videos/stingers/ink_transitions/transition_left/',
    'stinger_right': 'assets/media/videos/stingers/ink_transitions/transition_right/',
};

const videoMapName = {
	'intro': 'Intro',
	'starting_soon': 'Starting Soon',
	'intro_starting_soon': 'Intro + Starting Soon',
	'outro': 'Outro',
    'obs_default': 'OBS Default',
    'stinger_left': '(Left) Stinger',
    'stinger_right': '(Right) Stinger',
    'fresh_season_stinger_left': '(Left) Spring Stinger',
    'fresh_season_stinger_right': '(Right) Spring Stinger',
    'sizzle_season_stinger_left': '(Left) Summer Stinger',
    'sizzle_season_stinger_right': '(Right) Summer Stinger',
    'drizzle_season_stinger_left': '(Left) Autumn Stinger',
    'drizzle_season_stinger_right': '(Right) Autumn Stinger',
    'chill_season_stinger_left': '(Left) Winter Stinger',
    'chill_season_stinger_right': '(Right) Winter Stinger',
};

const celebrationVideos = ["intro", "starting_soon", "intro_starting_soon"];

const seasonalVideos = ["intro", "starting_soon", "intro_starting_soon", "outro", "stinger_left", "stinger_right"];

const brbVideos = ["bathroom_break", "food_break"];

if (videoKey && videoMap[videoKey]) {
    const videoKeyOG = videoKey;

    const videoSourceMP4 = document.getElementById('mp4-video');
	const videoSourceWebM = document.getElementById('webm-video');
	const videoElement = document.getElementById('selectedVideo');

    console.log('Current Season:', currentSeason);
    let seasonName = seasonMapName[currentSeason];

    let videoName = videoMapName[videoKey];
    const videoDirValue = videoMapDir[videoKey];
    let videoLink = videoMap[videoKey];
    let videoPath = '';

    let videoFileName = currentSeason;

    if (seasonalVideos.includes(videoKeyOG)) {
        videoFileName += `_${videoLink}`;
    }

    const celebrationValue = true;
    if (celebrationValue === true) {
        const isCelebrationTime = celebrationValue;
        console.log(`Celebration Time: ${isCelebrationTime}`);

        if (celebrationVideos.includes(videoKeyOG)) {
            videoFileName += '_celebration';
        }
    } else {
        const isCelebrationTime = celebrationValue;
        console.log(`Celebration Time: ${isCelebrationTime}`);
    }

    videoPath += videoDirValue + videoFileName

    console.log(`rootUrl:`, rootUrl);

    if (videoSourceMP4 && videoSourceMP4.src) {
        rootUrl.search = '';
        rootUrl.hash = '';

        videoSourceMP4.src = rootUrl.toString();
    }

    if (videoSourceWebM && videoSourceWebM.src) {
        rootUrl.search = '';
        rootUrl.hash = '';

        videoSourceWebM.src = rootUrl.toString();
    }

    videoSourceMP4.src += `/${videoPath}.mp4`;
    videoSourceWebM.src += `/${videoPath}.webm`;

    console.log('Video swapped to:', videoName);
    console.log(`(MP4) "${videoName}" URL:`, videoSourceMP4.src);
    console.log(`(WebM) "${videoName}" URL:`, videoSourceWebM.src);

    videoElement.load(); // Reloads the video player with the new source
}

const toggleFooter = urlParams.get('want_footer') || '1'; // Toggles On/Off the footer visibility using either the numbers "1" ("ON") or "0" (OFF)

const footer = document.getElementById('footer');

if (toggleFooter === '1') {
    footer.classList.remove('hidden');
    console.log('Toggled footer OFF.'); // This is only here to allow for easy embedding video through OBS Studio without breaking immersion.
    // By default, this will be visibile.
} else {
    footer.classList.add('hidden');
    console.log('Toggled footer ON.');
}

function playPauseMedia() {
    if (media.paused) {
        play.setAttribute("data-icon", "u");
        media.play();
    } else {
        play.setAttribute("data-icon", "P");
        media.pause();
    }
}

play.addEventListener("click", playPauseMedia);

stop.addEventListener("click", stopMedia);
media.addEventListener("ended", stopMedia);

rwd.addEventListener("click", mediaBackward);
fwd.addEventListener("click", mediaForward);

function stopMedia() {
    media.pause();
    media.currentTime = 0;
    play.setAttribute("data-icon", "P");
    rwd.classList.remove("active");
    fwd.classList.remove("active");
    clearInterval(intervalRwd);
    clearInterval(intervalFwd);
}

let intervalFwd;
let intervalRwd;

function mediaBackward() {
    clearInterval(intervalFwd);
    fwd.classList.remove("active");

    if (rwd.classList.contains("active")) {
        rwd.classList.remove("active");
        clearInterval(intervalRwd);
        media.play();
    } else {
        rwd.classList.add("active");
        media.pause();
        intervalRwd = setInterval(windBackward, 200);
    }
}

function mediaForward() {
    clearInterval(intervalRwd);
    rwd.classList.remove("active");

    if (fwd.classList.contains("active")) {
        fwd.classList.remove("active");
        clearInterval(intervalFwd);
        media.play();
    } else {
        fwd.classList.add("active");
        media.pause();
        intervalFwd = setInterval(windForward, 200);
    }
}

function windBackward() {
    if (media.currentTime <= 3) {
        rwd.classList.remove("active");
        clearInterval(intervalRwd);
        stopMedia();
    } else {
        media.currentTime -= 3;
    }
    }

    function windForward() {
    if (media.currentTime >= media.duration - 3) {
        fwd.classList.remove("active");
        clearInterval(intervalFwd);
        stopMedia();
    } else {
        media.currentTime += 3;
    }
}

media.addEventListener("timeupdate", setTime);

function setTime() {
    const minutes = Math.floor(media.currentTime / 60);
    const seconds = Math.floor(media.currentTime - minutes * 60);

    const minuteValue = minutes.toString().padStart(2, "0");
    const secondValue = seconds.toString().padStart(2, "0");

    const mediaTime = `${minuteValue}:${secondValue}`;
    timer.textContent = mediaTime;

    const barLength =
        timerWrapper.clientWidth * (media.currentTime / media.duration);
    timerBar.style.width = `${barLength}px`;
}

document.onclick = function (e) {
    console.log(e.x, e.y);
};