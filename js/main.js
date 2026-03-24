$(document).ready(function() {

    // ===== Длобавление class BODY при загрузке страницы
	$('body').addClass('_load');

	if (navigator.userAgent.indexOf('Mac OS X') != -1) {
		$("body").addClass("mac");
	} else {
		$("body").addClass("pc");
	}

	// === Burger menu
	$(document).on('click', '.header__burger', function () {
		$(this).find('.burger').toggleClass('active');
		$(this).toggleClass('active');
		$('.burger-content').slideToggle();
		$('body').toggleClass('no-scroll');
		$('.header').toggleClass('toggled');
	});

	$('.sub-menu').parent().click(function() {
		$(this).find('.sub-menu').toggleClass('active');
		$(this).find('a:has(+ .sub-menu)').toggleClass('active');
	});

	// === Header scroll
	$(window).scroll(function() {
		if ($(window).scrollTop() > 0) {
			$('.header').addClass('active');
		} else {
			$('.header').removeClass('active');
		}
	});
	
	if ($(window).scrollTop() > 0) {
		$('.header').addClass('active');
	} else {
		$('.header').removeClass('active');
	}

	// === Team select dropdown
	$(document).on('click', '.team__select-top', function (e) {
		e.stopPropagation();
		// Если это селект в reviews, doctor, results или prices - пропускаем, там своя логика
		if ($(this).closest('.reviews').length || $(this).closest('.doctor').length || $(this).closest('.results').length || $(this).closest('.prices').length) {
			return;
		}
		$(this).siblings('.team__select-items').toggleClass('active');
	});

	$(document).on('click', '.team__select-item', function (e) {
		// Если это селект в reviews, doctor, results или prices - пропускаем, там своя логика
		if ($(this).closest('.reviews').length || $(this).closest('.doctor').length || $(this).closest('.results').length || $(this).closest('.prices').length) {
			return;
		}
		const selectedText = $(this).text();
		$(this).closest('.team__select').find('.team__select-top span').text(selectedText);
		$(this).closest('.team__select-items').removeClass('active');
	});

	$(document).on('click', function (e) {
		if (!$(e.target).closest('.team__select').length) {
			$('.team__select-items').not('.reviews .team__select-items, .doctor .team__select-items, .results .team__select-items, .prices .team__select-items').removeClass('active');
		}
	});

	// === Docs
	$(document).on('click', '.docs__item', function () {
		const index = $(this).data('index');
		$('.docs__items').removeClass('active');
		$(`.docs__wrap[data-index="${index}"]`).addClass('active');
	});

	$(document).on('click', '.docs__wrap-top-close', function () {
		$('.docs__wrap').removeClass('active');
		$('.docs__items').addClass('active');
	});
	

	// === Sliders
	const licsSlider = new Swiper('.lics__items', {
		slidesPerView: 1,
		spaceBetween: 50,
		breakpoints: {
			992: {
				slidesPerView: 4
			},
			768: {
				slidesPerView: 3,
				spaceBetween: 50,
			},
			576: {
				slidesPerView: 2,
				spaceBetween: 25,
			},
		}
	});

	const servicesSlider = new Swiper('.doctor__services-slider', {
		slidesPerView: 1,
		spaceBetween: 20,
		breakpoints: {
			992: {
				slidesPerView: 3,
			},
			576: {
				slidesPerView: 2,
			},
		}
	})

	const doctorsSlider = new Swiper('.doctors__items', {
		slidesPerView: 1,
		spaceBetween: 10,
		breakpoints: {
			992: {
				slidesPerView: 4,
				spaceBetween: 0
			},
			576: {
				slidesPerView: 2,
			},
		}
	})

	const servSlider = new Swiper('.servslider__slider', {
		slidesPerView: 1,
		spaceBetween: 10,
		breakpoints: {
			992: {
				slidesPerView: 4,
				spaceBetween: 20,
			},
			576: {
				slidesPerView: 2,
			},
		}
	})

	const doctorSlider = new Swiper('.doctorslider__slider', {
		slidesPerView: 1,
		spaceBetween: 10,
		navigation: {
			nextEl: '.doctorslider__arrow--next',
			prevEl: '.doctorslider__arrow--prev'
		},
		breakpoints: {
			768: {
				spaceBetween: 24,
				slidesPerView: 2,
			},
			576: {
				slidesPerView: 2,
			},
		}
	})

	const servtypesSlider = new Swiper('.servtypes__slider', {
		slidesPerView: 1,
		spaceBetween: 10,
		breakpoints: {
			992: {
				slidesPerView: 1,
				spaceBetween: 20,
			},
			576: {
				slidesPerView: 2,
				spaceBetween: 20,
			},
		}
	})

	const hometeamSlider = new Swiper('.hometeam__slider', {
		slidesPerView: 1,
		spaceBetween: 10,
		navigation: {
			nextEl: '.hometeam__arrow--next',
			prevEl: '.hometeam__arrow--prev'
		},
		breakpoints: {
			992: {
				spaceBetween: 0,
				slidesPerView: 4,
			},
			768: {
				spaceBetween: 0,
				slidesPerView: 3,
			},
			576: {
				spaceBetween: 10,
				slidesPerView: 2,
			},
		}
	})

	const aboutSlider1 = new Swiper('.about__slider:not(.about__slider--mob)', {
		slidesPerView: 'auto',
		spaceBetween: 15,
		loop: true,
		speed: 6000,
		autoplay: {
			delay: 0,
			disableOnInteraction: false,
		},
		freeMode: true,
		freeModeMomentum: false,
		breakpoints: {
			768: {
				spaceBetween: 20,
			},
		}
	})

	const aboutSlider2 = new Swiper('.about__slider--mob', {
		slidesPerView: 'auto',
		spaceBetween: 15,
		loop: true,
		speed: 6000,
		autoplay: {
			delay: 0,
			disableOnInteraction: false,
			reverseDirection: true,
		},
		freeMode: true,
		freeModeMomentum: false,
		breakpoints: {
			768: {
				spaceBetween: 20,
			},
		}
	})

	// === Reviews tabs and select
	function limitReviewsItems() {
		if ($(window).width() <= 768) {
			$('.reviews__items').each(function() {
				const $items = $(this).find('.reviews__item');
				if ($items.length > 4) {
					$items.each(function(index) {
						if (index >= 4) {
							$(this).hide();
						} else {
							$(this).show();
						}
					});
					$(this).find('.reviews__more').show();
				} else {
					$(this).find('.reviews__more').hide();
				}
			});
		} else {
			$('.reviews__items .reviews__item').show();
			$('.reviews__items .reviews__more').hide();
		}
	}

	// Функция переключения контента
	function switchReviewsTab(tabIndex) {
		// Переключаем табы
		$('.reviews__tab').removeClass('active');
		$(`.reviews__tab[data-tab="${tabIndex}"]`).addClass('active');
		
		// Переключаем контент
		$('.reviews__items').removeClass('active');
		$(`.reviews__items[data-content="${tabIndex}"]`).addClass('active');
		
		// Обновляем текст в селекте
		const tabText = $(`.reviews__tab[data-tab="${tabIndex}"]`).text();
		$('.reviews .team__select-top span').text(tabText);
		
		// Применяем ограничение элементов
		limitReviewsItems();
	}

	// Клик по табу
	$(document).on('click', '.reviews__tab', function() {
		const tabIndex = $(this).data('tab');
		switchReviewsTab(tabIndex);
	});

	// Открытие/закрытие селекта в reviews
	$(document).on('click', '.reviews .team__select-top', function(e) {
		e.stopPropagation();
		$(this).siblings('.team__select-items').toggleClass('active');
	});

	// Клик по элементу селекта в reviews
	$(document).on('click', '.reviews .team__select-item', function(e) {
		e.preventDefault();
		const tabIndex = $(this).data('tab');
		switchReviewsTab(tabIndex);
		$(this).closest('.team__select-items').removeClass('active');
	});

	// Закрытие селекта при клике вне его
	$(document).on('click', function(e) {
		if (!$(e.target).closest('.reviews .team__select').length) {
			$('.reviews .team__select-items').removeClass('active');
		}
	});

	// Клик по кнопке "Загрузить еще"
	$(document).on('click', '.reviews__more', function() {
		$(this).siblings('.reviews__item').show();
		$(this).hide();
	});

	// Применяем ограничение при загрузке и изменении размера окна
	limitReviewsItems();
	$(window).on('resize', limitReviewsItems);

	// === Doctor tabs and select
	// Функция переключения контента на странице doctor
	function switchDoctorTab(tabIndex) {
		// Переключаем табы
		$('.doctor .reviews__tab').removeClass('active');
		$(`.doctor .reviews__tab[data-tab="${tabIndex}"]`).addClass('active');
		
		// Переключаем контент
		$('.doctor__wrap-item').removeClass('active');
		$(`.doctor__wrap-item[data-content="${tabIndex}"]`).addClass('active');
		
		// Обновляем текст в селекте
		const tabText = $(`.doctor .reviews__tab[data-tab="${tabIndex}"]`).text();
		$('.doctor .team__select-top span').text(tabText);
	}

	// Клик по табу на странице doctor
	$(document).on('click', '.doctor .reviews__tab', function() {
		const tabIndex = $(this).data('tab');
		switchDoctorTab(tabIndex);
	});

	// Открытие/закрытие селекта в doctor
	$(document).on('click', '.doctor .team__select-top', function(e) {
		e.stopPropagation();
		$(this).siblings('.team__select-items').toggleClass('active');
	});

	// Клик по элементу селекта в doctor
	$(document).on('click', '.doctor .team__select-item', function(e) {
		e.preventDefault();
		const tabIndex = $(this).data('tab');
		switchDoctorTab(tabIndex);
		$(this).closest('.team__select-items').removeClass('active');
	});

	// Закрытие селекта при клике вне его
	$(document).on('click', function(e) {
		if (!$(e.target).closest('.doctor .team__select').length) {
			$('.doctor .team__select-items').removeClass('active');
		}
	});

	// === Doctor exp more functionality
	// Функция инициализации кнопок "Все сертификаты"
	function initDoctorExpMore() {
		$('.doctor__exp-item-content').each(function() {
			const $content = $(this);
			const $items = $content.find('.doctor__exp-el');
			const $moreBtn = $content.find('.doctor__exp-more');
			const itemsCount = $items.length;
			
			if (itemsCount > 3) {
				// Добавляем класс active к кнопке
				$moreBtn.addClass('active');
				// Скрываем элементы начиная с 4-го
				$items.each(function(index) {
					if (index >= 3) {
						$(this).hide();
					}
				});
			} else {
				// Убираем класс active если элементов 3 или меньше
				$moreBtn.removeClass('active');
			}
		});
	}

	// Клик по кнопке "Все сертификаты"
	$(document).on('click', '.doctor__exp-more', function() {
		const $btn = $(this);
		
		// Если кнопка не active - ничего не делаем
		if (!$btn.hasClass('active')) {
			return;
		}
		
		const $content = $btn.closest('.doctor__exp-item-content');
		const $items = $content.find('.doctor__exp-el');
		
		if ($btn.hasClass('expanded')) {
			// Сворачиваем
			$items.each(function(index) {
				if (index >= 3) {
					$(this).hide();
				}
			});
			$btn.removeClass('expanded').text('Все сертификаты');
		} else {
			// Разворачиваем
			$items.show();
			$btn.addClass('expanded').text('Свернуть');
		}
	});

	// Инициализируем при загрузке
	initDoctorExpMore();

	// === Doctor reviews more functionality
	// Функция инициализации кнопки "Загрузить еще" в отзывах врача
	function initDoctorReviewsMore() {
		const $doctorReviews = $('.doctor__reviews');
		if ($doctorReviews.length === 0) return;

		const $items = $doctorReviews.find('.reviews__item');
		const $moreBtn = $doctorReviews.find('.reviews__more');
		const $form = $doctorReviews.find('.reviews__form');
		const $title = $doctorReviews.find('.doctor__reviews-title');
		const itemsCount = $items.length;
		
		if ($(window).width() <= 768) {
			// На мобильных устройствах применяем логику скрытия
			if (itemsCount > 3) {
				// Добавляем класс active к кнопке
				$moreBtn.addClass('active');
				// Скрываем элементы начиная с 4-го
				$items.each(function(index) {
					if (index >= 3) {
						$(this).hide();
					}
				});
				// Скрываем форму и заголовок
				$form.hide();
				$title.hide();
			} else {
				// Убираем класс active если элементов 3 или меньше
				$moreBtn.removeClass('active');
			}
		} else {
			// На десктопе показываем все элементы
			$items.show();
			$form.show();
			$title.show();
			$moreBtn.removeClass('active').removeClass('expanded');
		}
	}

	// Клик по кнопке "Загрузить еще" в отзывах врача
	$(document).on('click', '.doctor__reviews .reviews__more', function() {
		const $btn = $(this);
		
		// Если кнопка не active - ничего не делаем
		if (!$btn.hasClass('active')) {
			return;
		}
		
		const $doctorReviews = $btn.closest('.doctor__reviews');
		const $items = $doctorReviews.find('.reviews__item');
		const $form = $doctorReviews.find('.reviews__form');
		const $title = $doctorReviews.find('.doctor__reviews-title');
		
		if ($btn.hasClass('expanded')) {
			// Сворачиваем
			$items.each(function(index) {
				if (index >= 3) {
					$(this).hide();
				}
			});
			$form.hide();
			$title.hide();
			$btn.removeClass('expanded').text('Загрузить еще');
		} else {
			// Разворачиваем
			$items.show();
			$form.show();
			$title.show();
			$btn.addClass('expanded').text('Свернуть');
		}
	});

	// Инициализируем при загрузке
	initDoctorReviewsMore();
	// Обновляем при изменении размера окна
	$(window).on('resize', initDoctorReviewsMore);

	// === Results tabs and select
	// Функция переключения контента на странице results
	function switchResultsTab(tabIndex) {
		// Переключаем табы
		$('.results .reviews__tab').removeClass('active');
		$(`.results .reviews__tab[data-tab="${tabIndex}"]`).addClass('active');
		
		// Переключаем контент
		$('.results__items').removeClass('active');
		$(`.results__items[data-content="${tabIndex}"]`).addClass('active');
		
		// Обновляем текст в селекте
		const tabText = $(`.results .reviews__tab[data-tab="${tabIndex}"]`).text();
		$('.results .team__select-top span').text(tabText);

		initBeforeAfterSlider();
	}

	// Клик по табу на странице results
	$(document).on('click', '.results .reviews__tab', function() {
		const tabIndex = $(this).data('tab');
		switchResultsTab(tabIndex);
	});

	// Открытие/закрытие селекта в results
	$(document).on('click', '.results .team__select-top', function(e) {
		e.stopPropagation();
		$(this).siblings('.team__select-items').toggleClass('active');
	});

	// Клик по элементу селекта в results
	$(document).on('click', '.results .team__select-item', function(e) {
		e.preventDefault();
		const tabIndex = $(this).data('tab');
		switchResultsTab(tabIndex);
		$(this).closest('.team__select-items').removeClass('active');
	});

	// Закрытие селекта при клике вне его
	$(document).on('click', function(e) {
		if (!$(e.target).closest('.results .team__select').length) {
			$('.results .team__select-items').removeClass('active');
		}
	});

	// === Before/After Slider
	function initBeforeAfterSlider() {
		$('.before-after-slider').each(function() {
			const $slider = $(this);
			const $handle = $slider.find('.before-after-slider__handle');
			const $after = $slider.find('.before-after-slider__after');
			const $afterImg = $after.find('img');
			const $beforeImg = $slider.find('.before-after-slider__before img');
			let isDragging = false;

			// Устанавливаем ширину изображения в after
			function updateAfterImageSize() {
				const afterWidth = $after.width();
				const percentage = (afterWidth / $slider.width()) * 100;
				
				if (percentage > 0) {
					// Ширина изображения = 100% от слайдера / процент ширины контейнера
					const imageWidthPercent = (100 / percentage) * 100;
					$afterImg.css('width', imageWidthPercent + '%');
				}
			}

			function updateSlider(x) {
				const rect = $slider[0].getBoundingClientRect();
				const offsetX = x - rect.left;
				let percentage = (offsetX / rect.width) * 100;
				
				// Ограничиваем от 0% до 100%
				percentage = Math.max(0, Math.min(100, percentage));
				
				$after.css('width', percentage + '%');
				$handle.css('left', percentage + '%');
				
				// Обновляем размер изображения после изменения ширины контейнера
				updateAfterImageSize();
			}

			function onMove(e) {
				if (!isDragging) return;
				
				e.preventDefault();
				const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
				updateSlider(clientX);
			}

			function onStart(e) {
				isDragging = true;
				$slider.addClass('dragging');
				const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
				updateSlider(clientX);
			}

			function onEnd() {
				isDragging = false;
				$slider.removeClass('dragging');
			}

			// Ждем загрузки изображения перед инициализацией
			$beforeImg.on('load', function() {
				updateAfterImageSize();
			});

			// Если изображение уже загружено
			if ($beforeImg[0] && $beforeImg[0].complete) {
				updateAfterImageSize();
			}

			// Обновляем при изменении размера окна
			$(window).on('resize', function() {
				updateAfterImageSize();
			});

			// Mouse events
			$handle.on('mousedown', onStart);
			$(document).on('mousemove', onMove);
			$(document).on('mouseup', onEnd);

			// Touch events
			$handle.on('touchstart', onStart);
			$(document).on('touchmove', onMove);
			$(document).on('touchend', onEnd);

			// Клик по слайдеру
			$slider.on('click', function(e) {
				if (!$(e.target).closest('.before-after-slider__handle').length) {
					updateSlider(e.clientX);
				}
			});
		});
	}

	// Инициализируем слайдеры при загрузке
	initBeforeAfterSlider();

	// === Prices tabs and select
	// Функция переключения контента на странице prices
	function switchPricesTab(tabIndex) {
		// Переключаем табы
		$('.prices .reviews__tab').removeClass('active');
		$(`.prices .reviews__tab[data-tab="${tabIndex}"]`).addClass('active');
		
		// Переключаем контент
		$('.prices__items').removeClass('active');
		$(`.prices__items[data-content="${tabIndex}"]`).addClass('active');
		
		// Обновляем текст в селекте
		const tabText = $(`.prices .reviews__tab[data-tab="${tabIndex}"]`).text();
		$('.prices .team__select-top span').text(tabText);
	}

	// Клик по табу на странице prices
	$(document).on('click', '.prices .reviews__tab', function() {
		const tabIndex = $(this).data('tab');
		switchPricesTab(tabIndex);
	});

	// Открытие/закрытие селекта в prices
	$(document).on('click', '.prices .team__select-top', function(e) {
		e.stopPropagation();
		$(this).siblings('.team__select-items').toggleClass('active');
	});

	// Клик по элементу селекта в prices
	$(document).on('click', '.prices .team__select-item', function(e) {
		e.preventDefault();
		const tabIndex = $(this).data('tab');
		switchPricesTab(tabIndex);
		$(this).closest('.team__select-items').removeClass('active');
	});

	// Закрытие селекта при клике вне его
	$(document).on('click', function(e) {
		if (!$(e.target).closest('.prices .team__select').length) {
			$('.prices .team__select-items').removeClass('active');
		}
	});

	// accordeon
	$('.prices__item-title').click(function() {
		$(this).toggleClass('active');
		$(this).next().slideToggle();
	});

	// definition show more/less
	$('.definition__more').click(function() {
		const $content = $(this).siblings('.definition__content');
		$content.toggleClass('collapsed');
		
		if ($content.hasClass('collapsed')) {
			$(this).text('Показать еще');
		} else {
			$(this).text('Свернуть');
		}
	});

});
