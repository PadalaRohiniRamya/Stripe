const track = document.getElementById('logoTrack');
const logos = track.innerHTML;

// Append a second copy of the logos to the end of the track
track.innerHTML = logos + logos;