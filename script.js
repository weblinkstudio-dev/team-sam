var u = "https://api.whatsapp.com/send/?phone=5514997911839&text=" + encodeURIComponent("Oi! Gostaria de saber mais sobre o programa de consultoria...");
        document.querySelectorAll(".wa").forEach(function (a) { a.href = u; a.target = "_blank"; a.rel = "noopener" });
document.querySelectorAll("#faq .fqr > details").forEach(function (detail) {
    detail.addEventListener("toggle", function () {
        if (!detail.open) return;
        document.querySelectorAll("#faq .fqr > details").forEach(function (other) {
            if (other !== detail) other.open = false;
        });
    });
});

var faq = document.querySelector("#faq .fq");
if (faq) {
    var faqIntro = faq.querySelector(".fql");
    var faqQuestions = faq.querySelector(".fqr");
    var faqContact = faq.querySelector(".faq-contact");
    if (faqIntro && faqQuestions && faqContact) {
        function updateFaqContactOrder() {
            if (window.matchMedia("(max-width: 620px)").matches) {
                if (faqContact.parentElement !== faq) faq.appendChild(faqContact);
            } else if (faqContact.parentElement !== faqIntro) {
                faqIntro.appendChild(faqContact);
            }
        }

        updateFaqContactOrder();
        window.addEventListener("resize", updateFaqContactOrder);
    }
}

var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target) } }) }, { threshold: .1 });
document.querySelectorAll(".rv").forEach(function (el) { io.observe(el) });
if (window.matchMedia("(max-width: 620px)").matches) {
    var stepCards = document.querySelectorAll("#como .sl");
    var stepObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle("is-active", entry.isIntersecting);
        });
    }, { threshold: 0 });
    stepCards.forEach(function (card) { stepObserver.observe(card) });
}

var testimonialTrack = document.getElementById("testimonial-track");
var testimonialImages = testimonialTrack ? Array.prototype.slice.call(testimonialTrack.querySelectorAll("img")) : [];
var testimonialDialog = document.querySelector(".testimonial-lightbox");
var testimonialDialogImage = testimonialDialog && testimonialDialog.querySelector("img");
if (testimonialTrack && testimonialDialog && testimonialDialogImage) {
    var desktopTestimonialIndex = 0;

    function getTestimonialIndex() {
        var trackCenter = testimonialTrack.getBoundingClientRect().left + testimonialTrack.clientWidth / 2;
        return testimonialImages.reduce(function (closestIndex, image, index) {
            var imageCenter = image.getBoundingClientRect().left + image.clientWidth / 2;
            var closestCenter = testimonialImages[closestIndex].getBoundingClientRect().left +
                testimonialImages[closestIndex].clientWidth / 2;
            return Math.abs(imageCenter - trackCenter) < Math.abs(closestCenter - trackCenter) ? index : closestIndex;
        }, 0);
    }

    function scrollToTestimonial(index) {
        var image = testimonialImages[index];
        var imageRect = image.getBoundingClientRect();
        var trackRect = testimonialTrack.getBoundingClientRect();
        var left = testimonialTrack.scrollLeft + imageRect.left - trackRect.left -
            (testimonialTrack.clientWidth - image.clientWidth) / 2;
        testimonialTrack.scrollTo({ left: left, behavior: "smooth" });
    }

    function updateTestimonialCarousel() {
        if (window.innerWidth <= 620) {
            testimonialImages.forEach(function (image) {
                image.removeAttribute("data-carousel-position");
                image.style.removeProperty("--testimonial-offset");
            });
            return;
        }

        var positionLimit = Math.floor(testimonialImages.length / 2);
        var imageWidth = testimonialImages[0].offsetWidth;
        testimonialImages.forEach(function (image, index) {
            var position = (index - desktopTestimonialIndex + testimonialImages.length) % testimonialImages.length;
            if (position > positionLimit) position -= testimonialImages.length;
            var scale = 1.12;
            var offset = Math.sign(position) * (
                (imageWidth * (1 + scale) / 2 + 25) +
                Math.max(0, Math.abs(position) - 1) * (imageWidth + 25)
            );
            image.setAttribute("data-carousel-position", String(position));
            image.style.setProperty("--testimonial-offset", offset + "px");
        });
    }

    function moveTestimonialCarousel(direction) {
        if (window.innerWidth > 620) {
            desktopTestimonialIndex = (desktopTestimonialIndex + direction + testimonialImages.length) % testimonialImages.length;
            updateTestimonialCarousel();
            return;
        }

        var nextIndex = getTestimonialIndex() + direction;
        scrollToTestimonial(Math.max(0, Math.min(testimonialImages.length - 1, nextIndex)));
    }

    testimonialImages.forEach(function (image) {
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-haspopup", "dialog");

        function openTestimonial() {
            testimonialDialogImage.src = image.currentSrc || image.src;
            testimonialDialogImage.alt = image.alt;
            testimonialDialog.showModal();
        }

        image.addEventListener("click", openTestimonial);
        image.addEventListener("load", updateTestimonialCarousel);
        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openTestimonial();
            }
        });
    });

    testimonialDialog.querySelector(".testimonial-lightbox__close").addEventListener("click", function () {
        testimonialDialog.close();
    });
    testimonialTrack.parentElement.querySelector(".testimonial-carousel__arrow--prev").addEventListener("click", function () {
        moveTestimonialCarousel(-1);
    });
    testimonialTrack.parentElement.querySelector(".testimonial-carousel__arrow--next").addEventListener("click", function () {
        moveTestimonialCarousel(1);
    });
    window.addEventListener("resize", updateTestimonialCarousel);
    updateTestimonialCarousel();
} else {
    console.error("Carrossel de depoimentos incompleto: faltam a faixa ou a janela de tela cheia.");
}

document.querySelectorAll("[data-n]").forEach(function (el) {
            var t = +el.dataset.n;
            var s = 0;
            var text = el.textContent.trim();
            var p = text.charAt(0) == "+" ? "+" : "";
            var suffix = text.slice(-1) == "%" ? "%" : "";
            el.textContent = p + "0" + suffix;
            var k = new IntersectionObserver(function (e) {
                if (!e[0].isIntersecting) return;
                k.disconnect();
                var i = setInterval(function () {
                    s += Math.ceil(t / 30);
                    if (s >= t) {
                        s = t;
                        clearInterval(i);
                    }
                    el.textContent = p + s + suffix;
                }, 30);
            });
            k.observe(el);
        });
        var g = document.getElementById("gal"), mb = document.getElementById("mb"), cn = document.getElementById("cnt"); mb.addEventListener("click", function () { var visible = Array.prototype.find.call(g.querySelectorAll("img.gi:not(.h)"), function (img) { var r = img.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0 }); var visibleTop = visible ? visible.getBoundingClientRect().top : 0, scrollTop = window.pageYOffset, hs = g.querySelectorAll("img.h"); hs.forEach(function (img) { img.classList.remove("h"); img.classList.add("pop") }); cn.textContent = "Mostrando " + g.querySelectorAll("img").length + " de " + g.querySelectorAll("img").length; mb.style.display = "none"; requestAnimationFrame(function () { var top = visible ? window.pageYOffset + visible.getBoundingClientRect().top - visibleTop : scrollTop; window.scrollTo({ top: top, left: window.pageXOffset, behavior: "instant" }) }) });
        var hi = document.querySelector("#top .hi"), fb = document.querySelector(".fbg"); if (hi) hi.src = "images/img-capa.png"; if (hi && fb) fb.src = hi.src;

        document.querySelectorAll(".student-player").forEach(function (player) {
            var video = player.querySelector(".student-video");
            if (!video) {
                console.error("Player do aluno sem elemento de vídeo.", player);
                return;
            }

            video.controls = false;
            video.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");
            player.setAttribute("data-playing", "false");
            player.setAttribute("data-controls-hidden", "false");

            function createIcon(name) {
                var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                var icons = {
                    play: "M8 5v14l11-7z",
                    pause: "M8 5h3v14H8zM15 5h3v14h-3z",
                    volume: "M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",
                    muted: "M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6",
                    fullscreen: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"
                };
                svg.setAttribute("viewBox", "0 0 24 24");
                svg.setAttribute("aria-hidden", "true");
                path.setAttribute("d", icons[name]);
                path.setAttribute("fill", name === "play" ? "currentColor" : "none");
                path.setAttribute("stroke", name === "play" ? "none" : "currentColor");
                path.setAttribute("stroke-width", "2");
                path.setAttribute("stroke-linecap", "round");
                path.setAttribute("stroke-linejoin", "round");
                svg.appendChild(path);
                return svg;
            }

            function setButtonIcon(button, name, label) {
                button.replaceChildren(createIcon(name));
                button.setAttribute("aria-label", label);
                button.setAttribute("title", label);
            }

            function createButton(className, name, label) {
                var button = document.createElement("button");
                button.type = "button";
                button.className = className;
                setButtonIcon(button, name, label);
                return button;
            }

            var overlay = createButton("student-play-overlay", "play", "Reproduzir vídeo");
            var controls = document.createElement("div");
            controls.className = "student-controls";
            var row = document.createElement("div");
            row.className = "student-controls__row";
            var playButton = createButton("student-control", "play", "Reproduzir vídeo");
            var time = document.createElement("span");
            time.className = "student-time";
            time.textContent = "00:00 / 00:00";
            time.setAttribute("aria-live", "off");
            var spacer = document.createElement("span");
            spacer.className = "student-controls__spacer";
            var muteButton = createButton("student-control", video.muted ? "muted" : "volume",
                video.muted ? "Ativar áudio" : "Silenciar vídeo");
            var fullscreenButton = createButton("student-control", "fullscreen", "Assistir em tela cheia");
            var timeline = document.createElement("input");
            timeline.type = "range";
            timeline.className = "student-timeline";
            timeline.min = "0";
            timeline.max = "100";
            timeline.step = "0.1";
            timeline.value = "0";
            timeline.setAttribute("aria-label", "Progresso do vídeo");
            var status = document.createElement("span");
            status.className = "student-status";
            status.setAttribute("role", "status");
            status.setAttribute("aria-live", "polite");

            row.appendChild(playButton);
            row.appendChild(time);
            row.appendChild(spacer);
            row.appendChild(muteButton);
            row.appendChild(fullscreenButton);
            controls.appendChild(timeline);
            controls.appendChild(row);
            player.appendChild(overlay);
            player.appendChild(controls);
            player.appendChild(status);

            function formatTime(seconds) {
                if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
                var total = Math.floor(seconds);
                var minutes = Math.floor(total / 60);
                var remainder = total % 60;
                if (minutes >= 60) {
                    var hours = Math.floor(minutes / 60);
                    minutes %= 60;
                    return String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0") + ":" + String(remainder).padStart(2, "0");
                }
                return String(minutes).padStart(2, "0") + ":" + String(remainder).padStart(2, "0");
            }

            function updateProgress() {
                var duration = video.duration;
                var current = video.currentTime || 0;
                var progress = Number.isFinite(duration) && duration > 0 ? Math.min(100, current / duration * 100) : 0;
                timeline.value = String(progress);
                timeline.style.setProperty("--progress", progress + "%");
                time.textContent = formatTime(current) + " / " + formatTime(duration);
            }

            function updatePlayingState() {
                var playing = !video.paused && !video.ended;
                player.setAttribute("data-playing", String(playing));
                setButtonIcon(playButton, playing ? "pause" : "play", playing ? "Pausar vídeo" : "Reproduzir vídeo");
                setButtonIcon(overlay, "play", "Reproduzir vídeo");
                if (!playing) showControls();
            }

            function togglePlayback() {
                if (video.paused || video.ended) {
                    if (video.ended) video.currentTime = 0;
                    var playback = video.play();
                    if (playback && typeof playback.catch === "function") {
                        playback.catch(function (error) {
                            if (error.name !== "AbortError") {
                                console.error("Não foi possível reproduzir o vídeo.", error);
                                status.textContent = "Não foi possível reproduzir este vídeo. Tente novamente.";
                            }
                            updatePlayingState();
                        });
                    }
                } else {
                    video.pause();
                }
            }

            overlay.addEventListener("click", togglePlayback);
            playButton.addEventListener("click", togglePlayback);
            video.addEventListener("click", togglePlayback);

            video.addEventListener("play", updatePlayingState);
            video.addEventListener("pause", updatePlayingState);
            video.addEventListener("ended", updatePlayingState);
            video.addEventListener("timeupdate", updateProgress);
            video.addEventListener("loadedmetadata", updateProgress);
            video.addEventListener("durationchange", updateProgress);
            video.addEventListener("seeked", updateProgress);
            video.addEventListener("volumechange", function () {
                setButtonIcon(muteButton, video.muted ? "muted" : "volume",
                    video.muted ? "Ativar áudio" : "Silenciar vídeo");
            });
            video.addEventListener("error", function () {
                var message = video.error && video.error.message ? video.error.message : "erro de carregamento";
                console.error("Não foi possível carregar o vídeo: " + message);
                status.textContent = "Não foi possível carregar este vídeo.";
            });

            muteButton.addEventListener("click", function () {
                video.muted = !video.muted;
            });

            timeline.addEventListener("input", function () {
                var progress = Number(timeline.value);
                timeline.style.setProperty("--progress", progress + "%");
                if (Number.isFinite(video.duration) && video.duration > 0) {
                    video.currentTime = video.duration * progress / 100;
                    time.textContent = formatTime(video.currentTime) + " / " + formatTime(video.duration);
                }
            });

            fullscreenButton.addEventListener("click", function () {
                var request = player.requestFullscreen || player.webkitRequestFullscreen;
                if (document.fullscreenElement === player || document.webkitFullscreenElement === player) {
                    var exit = document.exitFullscreen || document.webkitExitFullscreen;
                    if (exit) exit.call(document);
                    return;
                }
                if (request) {
                    var fullscreen = request.call(player);
                    if (fullscreen && typeof fullscreen.catch === "function") {
                        fullscreen.catch(function (error) {
                            console.error("Não foi possível abrir o vídeo em tela cheia.", error);
                            status.textContent = "Não foi possível abrir a tela cheia neste dispositivo.";
                        });
                    }
                } else if (typeof video.webkitEnterFullscreen === "function") {
                    video.webkitEnterFullscreen();
                } else {
                    status.textContent = "Tela cheia não está disponível neste dispositivo.";
                }
            });

            var hideControlsTimer;
            function showControls() {
                window.clearTimeout(hideControlsTimer);
                player.setAttribute("data-controls-hidden", "false");
                if (!video.paused && !video.ended) {
                    hideControlsTimer = window.setTimeout(function () {
                        if (!video.paused && !video.ended && !player.contains(document.activeElement)) {
                            player.setAttribute("data-controls-hidden", "true");
                        }
                    }, 2800);
                }
            }

            player.addEventListener("pointermove", showControls);
            player.addEventListener("pointerdown", function (event) {
                var button = event.target.closest("button");
                if (event.pointerType === "mouse" && button) button.blur();
                showControls();
            });
            timeline.addEventListener("pointerup", function () {
                timeline.blur();
                showControls();
            });
            video.addEventListener("play", showControls);
            updateProgress();
        });

        var videoCarousel = document.querySelector(".vid");
        if (videoCarousel) {
            var carouselPlayers = Array.prototype.slice.call(videoCarousel.querySelectorAll(".student-player"));
            var carouselIndex = 0;
            var carouselPositionLimit = Math.floor(carouselPlayers.length / 2);
            var previousButton = videoCarousel.querySelector(".student-carousel__arrow--prev");
            var nextButton = videoCarousel.querySelector(".student-carousel__arrow--next");
            var carouselHovered = false;
            var carouselMoving = false;

            function getCarouselOffset(position) {
                var isMobile = window.innerWidth <= 620;
                var cardWidth = carouselPlayers[0].offsetWidth;
                var centerScale = isMobile ? 1.08 : 1.06;
                if (isMobile) {
                    var mobileGap = 20;
                    return Math.sign(position) * (
                        (cardWidth * (1.08 + .9) / 2 + mobileGap) +
                        Math.max(0, Math.abs(position) - 1) * (cardWidth + mobileGap)
                    );
                }
                return Math.sign(position) * (
                    (cardWidth * (1 + centerScale) / 2 + 25) +
                    Math.max(0, Math.abs(position) - 1) * (cardWidth + 25)
                );
            }

            function setCarouselPosition(player, position, teleport) {
                if (teleport) {
                    player.style.transition = "none";
                    player.style.opacity = "0";
                }
                var isActive = position === 0;
                player.setAttribute("data-carousel-position", String(position));
                player.setAttribute("aria-hidden", String(!isActive));
                player.style.setProperty("--carousel-offset", getCarouselOffset(position) + "px");
                player.querySelectorAll("button, input").forEach(function (control) {
                    control.tabIndex = isActive ? 0 : -1;
                });
                if (teleport) {
                    player.offsetHeight;
                    window.requestAnimationFrame(function () {
                        player.style.transition = "";
                        player.style.opacity = "";
                    });
                }
            }

            function updateCarousel() {
                carouselPlayers.forEach(function (player, index) {
                    var position = player.hasAttribute("data-carousel-position")
                        ? Number(player.getAttribute("data-carousel-position"))
                        : (index - carouselIndex + carouselPlayers.length) % carouselPlayers.length;
                    if (!player.hasAttribute("data-carousel-position") && position > Math.floor(carouselPlayers.length / 2)) {
                        position -= carouselPlayers.length;
                    }
                    setCarouselPosition(player, position, false);
                });
            }

            function moveCarousel(direction, onComplete) {
                if (carouselMoving) return false;
                carouselMoving = true;
                carouselIndex = (carouselIndex + direction + carouselPlayers.length) % carouselPlayers.length;
                carouselPlayers.forEach(function (player) {
                    var position = Number(player.getAttribute("data-carousel-position")) - direction;
                    setCarouselPosition(player, position, false);
                    var video = player.querySelector("video");
                    if (position !== 0 && video && !video.paused) video.pause();
                });
                window.setTimeout(function () {
                    carouselPlayers.forEach(function (player) {
                        var position = Number(player.getAttribute("data-carousel-position"));
                        if (position < -carouselPositionLimit) setCarouselPosition(player, carouselPositionLimit, true);
                        if (position > carouselPositionLimit) setCarouselPosition(player, -carouselPositionLimit, true);
                    });
                    carouselMoving = false;
                    if (typeof onComplete === "function") onComplete();
                }, 550);
                return true;
            }

            previousButton.addEventListener("click", function () {
                moveCarousel(-1);
            });
            nextButton.addEventListener("click", function () {
                moveCarousel(1);
            });

            carouselPlayers.forEach(function (player, index) {
                player.addEventListener("click", function (event) {
                    if (carouselMoving) return;
                    if (player.getAttribute("data-carousel-position") === "0") return;
                    if (event.target.closest(".student-controls")) return;
                    event.stopPropagation();
                    var shouldPlay = Boolean(event.target.closest(".student-play-overlay")) ||
                        event.target === player.querySelector("video");
                    var direction = Number(player.getAttribute("data-carousel-position")) > 0 ? 1 : -1;
                    var remainingMoves = Math.abs(Number(player.getAttribute("data-carousel-position")));
                    function bringToCenter() {
                        if (remainingMoves > 0) {
                            remainingMoves--;
                            moveCarousel(direction, bringToCenter);
                        } else if (shouldPlay) {
                            var video = player.querySelector("video");
                            if (video && video.paused) {
                                video.play().catch(function (error) {
                                    if (error.name !== "AbortError") {
                                        console.error("Não foi possível reproduzir o vídeo.", error);
                                    }
                                });
                            }
                        }
                    }
                    bringToCenter();
                }, true);
            });

            videoCarousel.addEventListener("pointerenter", function () {
                carouselHovered = true;
            });
            videoCarousel.addEventListener("pointerleave", function () {
                carouselHovered = false;
            });
            window.setInterval(function () {
                var isVideoPlaying = carouselPlayers.some(function (player) {
                    var video = player.querySelector("video");
                    return video && !video.paused && !video.ended;
                });
                if (window.innerWidth > 620 && !carouselHovered && !videoCarousel.contains(document.activeElement) && !isVideoPlaying) {
                    moveCarousel(1);
                }
            }, 4000);

            window.addEventListener("resize", updateCarousel);
            updateCarousel();
        }
    