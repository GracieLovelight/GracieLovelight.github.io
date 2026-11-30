console.log(`------------------`);
console.log(`Start of script...`);
console.log(`------------------`);
console.log(``);

const lNone = `None`;
const lGeneric = `Generic`;
const lIntro = `intro`;
const lOutro = `outro`;
const lCTA = `cta`;
const lCallToAction = `Call To Action`;
const lDefaultOBS = `obs_default`;
const lSeason = `Season`;

// c = Character:

const cSlashF = `/`; // F = Forward

const rootUrl = window.location.origin;
console.log(`Root Url:`, rootUrl);

// To allow all of the example video URLs to be used locally.
let rootUrlIncludesLH = rootUrl.toString().includes(`localhost`); // LH = localhost

let videoUrl = `video`;
if (rootUrlIncludesLH === true) {
    videoUrl += `.html`;
}

const lUrlExample1 = `${rootUrl}/${videoUrl}?$video=stinger_right&video_variant=sizzle_season&file_ext=webm&want_controls=0&want_autoplay=1&want_loop=0&want_scrolling=0&want_footer=0`;

const lUrlExample2 = `${rootUrl}/${videoUrl}?video=cta&video_variant=generic&file_ext=webm&want_controls=0&want_autoplay=1&want_loop=0&want_scrolling=0&want_footer=0`;

console.log(`------------------`);
console.log(`URL Examples:`);
console.log(`------------------`);
console.log(`- Url Example 1: ${lUrlExample1}`);
console.log(`- Url Example 2: ${lUrlExample2}`);
console.log(`------------------`);
console.log(``);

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
    'cta': 'call_to_action',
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
    'cta': 'assets/media/videos/cta/',
};

const paramKeyName = {
    'obs_default': 'OBS Default',
	'intro': 'Intro',
	'starting_soon': 'Starting Soon',
	'intro_starting_soon': 'Intro + Starting Soon',
	'brb': 'Be Right Back',
	'brb_bathroom': 'Bathroom Break',
	'brb_food': 'Food Break',
	'outro': 'Outro',
	'fresh_season': 'Spring',
	'fresh_season': 'Fresh Season',
    'fresh_season_stinger_left': '(Left) Fresh Season Stinger',
    'fresh_season_stinger_right': '(Right) Fresh Season Stinger',
	'sizzle_season': 'Summer',
	'sizzle_season': 'Sizzle Season',
    'sizzle_season_stinger_left': '(Left) Sizzle Season Stinger',
    'sizzle_season_stinger_right': '(Right) Sizzle Season Stinger',
	'drizzle_season': 'Autumn',
	'drizzle_season': 'Drizzle Season',
    'drizzle_season_stinger_left': '(Left) Drizzle Season Stinger',
    'drizzle_season_stinger_right': '(Right) Drizzle Season Stinger',
    'chill_season': 'Winter',
    'chill_season': 'Chill Season',
    'chill_season_stinger_left': '(Left) Chill Season Stinger',
    'chill_season_stinger_right': '(Right) Chill Season Stinger',
    'stinger_left': '(Left) Stinger',
    'stinger_right': '(Right) Stinger',
	'video_variant': 'Video Variant',
	'cta': `${lCallToAction}`,
	'cta_generic': `${lGeneric} ${lCallToAction}`,
};

const paramMapName = {
	'video': `Video`,
	'video_variant': `Video Variant`,
	'is_celebration': `Is Celebration Time`,
	'want_controls': `Want Controls`,
	'want_autoplay': `Want Autoplay`,
	'want_loop': `Want Loop`,
	'want_scrolling': `Want Scrolling`,
	'want_footer': `Want Footer`,
};

const videoKN = `video`; // KN = Key Name
let videoKey = urlParams.get(`${videoKN}`) || `obs_default`; // Swaps the video's source.
console.log(`The "${videoKN}" is set to:`, videoKey);

const fileExtType = urlParams.get('file_ext') || `mp4`;

const isCelebrationTimeKN = `is_celebration`; // KN = Key Name
let isCelebrationTimeExists = urlParams.has(`${isCelebrationTimeKN}`); // Checks if is celebration parameter has been entered.
let isCelebrationTime = false;
if (isCelebrationTimeExists === true) {
    isCelebrationTime = urlParams.get(`${isCelebrationTimeKN}`);
} else {
    isCelebrationTimeExists = true;
}
console.log(`The "${isCelebrationTimeKN}" is set to:`, isCelebrationTime);

const videoVariantKN = `video_variant`; // KN = Key Name
let videoVariant = urlParams.get(`${videoVariantKN}`) || `${lNone}`; // Swaps between videos.
console.log(`The "${paramKeyName[videoVariantKN]}" is set to:`, videoVariant);

if (urlParams.has(`${videoKN}`) && urlParams.get(`${videoKN}`).includes(' ')) {
    const cleanValue = urlParams.get(`${videoKN}`).replaceAll(' ', '_');
    urlParams.set(`${videoKN}`, cleanValue);
    console.log("Updated value:", cleanValue);
}

const celebrationVideos = ["intro", "starting_soon", "intro_starting_soon"];

const seasonNames = ["fresh_season", "sizzle_season", "drizzle_season", "chill_season"];

const seasonalVideos = ["intro", "starting_soon", "intro_starting_soon", "outro", "stinger_left", "stinger_right"];

const introVideos = ["version_1", "nebulean", "modern_cretaceous", "carina_lagoon_nebula", "under_new_management", "splatoon_1_10th_anniversary", "grand_festival_stream", "generic"];

const brbVideos = ["bathroom_break", "food_break"];

const outroVideos = ["toony_orange_cityscape_destios", "elevator_recommendations_destios", "glitchy_destios", "toony_recommendations_destios", "pillars_of_creation_destios", "jazzy_cretaceous_destios", "wave_goodbye_destios", "wave_goodbye_aurora", "time_to_stop", "beach_modern_cretaceous", "beach_double_trouble", "the_last_goodbye", "dreaming_of_a_rick_roll", "dreaming_of_us", "dou_on_summer_nights_25", "dou_on_summer_nights_25_without_post_credit", "dou_on_summer_nights_25_with_post_credit", "dreaming_of_a_haunting", "dreaming_of_a_haunting_downpitched", "dou_in_the_warmth", "generic"];

const videoTypes = ["intro", "starting_soon", "intro_starting_soon", "outro", "stinger_left", "stinger_right", "cta"];

const videoVariants = ["fresh_season", "sizzle_season", "drizzle_season", "chill_season", "generic"];

const ctaVideoNames = ["cta_generic"];

const videoOthers = ["obs_default"];

console.log(`The "${videoKey}" is set to:`, videoMap[videoKey]);

if (videoKey && videoMap[videoKey]) {
    const videoKeyOG = videoKey;
    console.log('(OG) Video Key:', videoKeyOG);

    const videoVariantOG = videoVariant;

    const videoSource = document.getElementById(`${fileExtType}-video`);
    const videoSourceMP4 = document.getElementById('mp4-video');
	const videoSourceMOV = document.getElementById('mov-video');
	const videoSourceWebM = document.getElementById('webm-video');
	const videoElement = document.getElementById('selectedVideo');

    let videoName = paramKeyName[videoKey];
    console.log('Video Name:', videoName);

    let videoDirValue = videoMapDir[videoKey];
    const videoDirValueOG = videoDirValue;

    let videoLink = videoMap[videoKey];
    const videoLinkOG = videoLink;

    let videoPath = '';
    let videoFileName = '';
    let videoVariantName = '';
    let paramKey = '';

    const videoKeyIncludesIntro = videoVariants.includes(videoKeyOG) && videoKeyOG === lIntro;
    const videoKeyIncludesIntroVariant = introVideos.includes(videoKeyOG) && videoKeyIncludesIntro == true;

    const videoKeyIncludesOutro = videoVariants.includes(videoKeyOG) && videoKeyOG === lOutro;
    const videoKeyIncludesOutroVariant = outroVideos.includes(videoKeyOG) && videoKeyIncludesOutro == true;

    const videoKeyIncludesBrbVid = brbVideos.includes(videoKeyOG);
    const videoKeyIncludesSeasonVariants = seasonNames.includes(videoVariantOG);

    const videoKeyIncludesCtaVid = videoTypes.includes(videoKeyOG) && videoKeyOG === lCTA;
    console.log(`videoKeyIncludesCtaVid:`, videoKeyIncludesCtaVid);

    const videoKeyIncludesVidVariants = videoVariants.includes(videoVariantOG);
    console.log(`Does the "${videoKeyOG}" Video Variant Exist:`, videoKeyIncludesVidVariants);

    const videoVariantExists = videoTypes.includes(videoKeyOG);
    console.log(`${paramMapName[videoVariantKN]} Exists:`, videoVariantExists);

    const videoKeyIncludesDefaultOBS = videoKeyOG === lDefaultOBS;
    console.log(`videoKeyIncludesDefaultOBS:`, videoKeyIncludesDefaultOBS);

    let selectedVideos = '';

    if (videoVariantExists === true) {
        paramKey = `${videoVariantKN}`;
        videoVariantName = paramKeyName[paramKey];
        console.log(`${videoVariantName}:`, videoVariant);
        videoFileName = videoVariant;
    }

    if (videoKeyIncludesIntroVariant === true) {
        selectedVideos = introVideos;
        videoFileName = videoKey;

        console.log(`videoVariant: "${videoVariant}"`);
        console.log(`videoFileName: "${videoFileName}"`);
        console.log(`videoLink: "${videoLink}"`);
        console.log(`videoDirValue: "${videoDirValue}"`);

        if (videoKeyIncludesVidVariants === true) {
            videoDirValue += `${videoVariant}/`;
            videoFileName = `${videoLink}_${videoVariant}`;
        }
    } else if (videoKeyIncludesOutroVariant === true) {
        selectedVideos = outroVideos;
        videoFileName = videoKey;

        console.log(`videoVariant: "${videoVariant}"`);
        console.log(`videoFileName: "${videoFileName}"`);
        console.log(`videoLink: "${videoLink}"`);
        console.log(`videoDirValue: "${videoDirValue}"`);

        if (videoKeyIncludesVidVariants === true) {
            videoDirValue += `${videoVariant}/`;
            videoFileName = `${videoLink}_${videoVariant}`;
        }
    } else if (videoKeyIncludesBrbVid === true) {
        selectedVideos = brbVideos;

        if (brbVideos.includes(videoKeyOG)) {
            videoFileName += `_${videoLink}`;
        }
    } else if (videoKeyIncludesCtaVid === true) {
        selectedVideos = ctaVideoNames;
        console.log(`Pre += videoFileName: "${videoFileName}"`);
        videoFileName = videoKey;

        console.log(`videoVariant: "${videoVariant}"`);
        console.log(`videoFileName: "${videoFileName}"`);
        console.log(`videoLink: "${videoLink}"`);
        console.log(`videoDirValue: "${videoDirValue}"`);

        if (videoKeyIncludesVidVariants === true) {
            videoDirValue += `${videoVariant}/`;
            videoFileName = `${videoLink}_${videoVariant}`;
        }
    } else if (videoKeyIncludesSeasonVariants === true) {
        let currentSeason = videoVariantOG;
        let seasonName = paramKeyName[currentSeason];
        console.log(`Current Season: "(${currentSeason}) ${seasonName}"`);

        selectedVideos = seasonalVideos;
        videoFileName = currentSeason;

        if (videoKeyIncludesVidVariants === true) {
            videoFileName += `_${videoLinkOG}`;
        }
    } else if (videoKeyIncludesDefaultOBS === true) {
        selectedVideos = videoOthers;

        console.log(`videoDirValue: "${videoDirValue}"`);

        videoFileName = videoLink;
        console.log(`videoFileName: "${videoFileName}"`);
    } else {
        selectedVideos = `${lNone}`;
    }
    console.log(`Selected Videos: "${selectedVideos}"`);

    if (videoKeyOG !== videoKey) {
        console.log(`Video Key: "${videoKey}"`);
    }

    if (isCelebrationTime === true) {
        if (celebrationVideos.includes(videoKeyOG)) {
            videoFileName += '_celebration';
        }
    }
    console.log(`${paramMapName[isCelebrationTimeKN]}: ${isCelebrationTime}`);

    console.log('Video File Name:', `"${videoFileName}"`);

    if (videoDirValueOG !== videoDirValue) {
        console.log('(OG) Video Directory:', `"${videoDirValueOG}"`);
    }
    console.log('Video Directory:', `"${videoDirValue}"`);


    if (videoLinkOG !== videoLink) {
        console.log('(OG) Video Link:', `"${videoLinkOG}"`);
    }
    console.log('Video Link:', `"${videoLink}"`);

    console.log(`videoFileName: "${videoFileName}"`);

    if (videoKeyIncludesDefaultOBS === false) {
        videoPath += videoDirValue + videoFileName
        console.log(`videoPath: "${videoPath}"`);

        if (videoSource && videoSource.src) {
            rootUrl.search = '';
            rootUrl.hash = '';

            videoSource.src = rootUrl.toString();

        } else if (videoSourceMP4 && videoSourceMP4.src) {
            rootUrl.search = '';
            rootUrl.hash = '';

            videoSourceMP4.src = rootUrl.toString();
        } else if (videoSourceMOV && videoSourceMOV.src) {
            rootUrl.search = '';
            rootUrl.hash = '';

            videoSourceMOV.src = rootUrl.toString();
        } else if (videoSourceWebM && videoSourceWebM.src) {
            rootUrl.search = '';
            rootUrl.hash = '';

            videoSourceWebM.src = rootUrl.toString();
        }

        const endsWithSlashF = videoSource.src.endsWith(`${cSlashF}`); // F = Forward
        console.log(`Video Source SRC Ends with "${cSlashF}":`, endsWithSlashF);

        if (endsWithSlashF === false) {
            videoSource.src += `/`;
        }
        videoSource.src += `${videoPath}.${fileExtType}`;

        console.log('Video swapped to:', videoName);
        console.log(`(${fileExtType}) "${videoName}" URL:`, videoSource.src);

        videoElement.load(); // Reloads the video player with the new source

    } else {
        videoPath = videoDirValue + videoFileName
        console.log(`videoPath: "${videoPath}"`);

        console.log(`Loading this URL is not supported: "${videoPath}"`);
    }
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