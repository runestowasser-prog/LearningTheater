const TimelineVisualizer = (() => {

    let root;
    let ruler;
    let tracks;
    let playhead;
	let onAnimationClick = null;
	let currentAnimations = [];

    function init() {
        root = document.getElementById("TimelineVisualizer2");

        root.innerHTML = `
            <div class="tv-container">
                <div class="tv-ruler"></div>
                <div class="tv-tracks"></div>
                <div class="tv-playhead"></div>
            </div>
        `;

        ruler = root.querySelector(".tv-ruler");
        tracks = root.querySelector(".tv-tracks");
        playhead = root.querySelector(".tv-playhead");
    }

	function updatePlayhead(time) {

		const pixelsPerSecond = 100;
		const x = time * pixelsPerSecond;

		playhead.style.left = `${x}px`;

		const center = root.clientWidth / 2;

		if (x > center) {
			root.scrollLeft = x - center;
		} else {
			root.scrollLeft = 0;
		}
	}
	
	function drawRuler(duration) {
    ruler.innerHTML = "";

    const pixelsPerSecond = 100;

    for (let second = 0; second <= duration; second++) {

        const tick = document.createElement("div");
        tick.className = "tv-tick";
        tick.style.left = `${second * pixelsPerSecond}px`;

        const label = document.createElement("span");
        label.textContent = second;

        tick.appendChild(label);
        ruler.appendChild(tick);
		}
	}
	
	function setAnimations(animations) {

		currentAnimations = animations;
		
		tracks.innerHTML = "";

		calculateRows(animations);

		const sorted = [...animations].sort(
			(a, b) => a.time - b.time
		);

		sorted.forEach(animation => {

			const start = animation.time;

			const block = document.createElement("div");
			block.className = "tv-animation";

			block.style.left = `${start * 100}px`;
			block.style.width = `${animation.duration * 100}px`;
			block.style.top = `${animation.row * 26 + 5}px`;

			if (animation.color) {
				block.style.backgroundColor = animation.color;
			}

			block.textContent = animation.actorName || "";
			block.addEventListener("click", () => {
				if (onAnimationClick) {
					onAnimationClick(animation.index);
				}
			});
			block.addEventListener("click", () => {
				if (onAnimationClick) {
					onAnimationClick(animation.index);
				}
			});
			makeDraggable(block, animation);
			
			tracks.appendChild(block);
			
		});
	}
	
	function setAnimationClickHandler(callback) {
		onAnimationClick = callback;
	}
	
	function makeDraggable(block, animation) {

		let startX;
		let startLeft;

		block.addEventListener("pointerdown", e => {

			if (e.button !== 0) return;

			e.preventDefault();

			startX = e.clientX;
			startLeft = block.offsetLeft;

			block.setPointerCapture(e.pointerId);
			block.classList.add("dragging");

		});

		block.addEventListener("pointermove", e => {

			if (!block.hasPointerCapture(e.pointerId)) return;

			const deltaX = e.clientX - startX;

			let newLeft = startLeft + deltaX;

			newLeft = Math.round(newLeft / 10) * 10;
			newLeft = Math.max(0, newLeft);

			block.style.left = `${newLeft}px`;

		});

		block.addEventListener("pointerup", e => {

			if (!block.hasPointerCapture(e.pointerId)) return;

			block.releasePointerCapture(e.pointerId);
			block.classList.remove("dragging");

			const newTime = Math.round(block.offsetLeft / 10) / 10;

			// Find den oprindelige animation
			const sourceAnimation = AllAnimations[animation.index];

			// Find dens AnimationType
			const type = AnimationTypes.find(
				t => t.id === sourceAnimation.type
			);

			if (!type?.timeline) return;

			// Opdater starttiden i AllAnimations
			sourceAnimation.args[type.timeline.time] = newTime;

			// Opdater visualiseringens data
			animation.time = newTime;

			// Tegn tidslinjen igen
			setAnimations(currentAnimations);

		});

	}
	function calculateRows(animations) {

		const rows = [];

		const sorted = [...animations].sort(
			(a, b) => a.time - b.time
		);

		sorted.forEach(animation => {

			const start = animation.time;
			const end = start + animation.duration;

			let row = 0;

			while (rows[row] !== undefined && rows[row] > start) {
				row++;
			}

			rows[row] = end;

			animation.row = row;

		});
	}

    return {
        init,
        updatePlayhead,
		drawRuler,
		setAnimations,
		setAnimationClickHandler,
		makeDraggable,
		calculateRows
    };

})();

