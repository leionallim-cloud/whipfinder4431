$(document).ready(function(){
	"use strict";
    
        /*==================================
* Author        : "ThemeSine"
* Template Name : CarVilla HTML Template
* Version       : 1.0
==================================== */




/*=========== TABLE OF CONTENTS ===========
1. Scroll To Top
2. welcome animation support
3. owl carousel
======================================*/

    // 1. Scroll To Top 
		$(window).on('scroll',function () {
			if ($(this).scrollTop() > 300) {
				$('.return-to-top').fadeIn();
			} else {
				$('.return-to-top').fadeOut();
			}
		});
		$('.return-to-top').on('click',function(){
				$('html, body').animate({
				scrollTop: 0
			}, 1500);
			return false;
		});

	// 2. welcome animation support

        $(window).load(function(){
        	$(".welcome-hero-txt h2,.welcome-hero-txt p").removeClass("animated fadeInUp").css({'opacity':'0'});
            $(".welcome-hero-txt button").removeClass("animated fadeInDown").css({'opacity':'0'});
        });

        $(window).load(function(){
        	$(".welcome-hero-txt h2,.welcome-hero-txt p").addClass("animated fadeInUp").css({'opacity':'0'});
            $(".welcome-hero-txt button").addClass("animated fadeInDown").css({'opacity':'0'});
        });

	
	// 3. owl carousel

		// i.  new-cars-carousel
		
			$("#new-cars-carousel").owlCarousel({
				items: 1,
				autoplay:true,
				loop: true,
				dots:true,
				mouseDrag:true,
				nav:false,
				smartSpeed:1000,
				transitionStyle:"fade",
				animateIn: 'fadeIn',
				animateOut: 'fadeOutLeft'
				// navText:["<i class='fa fa-angle-left'></i>","<i class='fa fa-angle-right'></i>"]
			});


		// ii. .testimonial-carousel
	
		
			var owl=$('.testimonial-carousel');
			owl.owlCarousel({
				items:3,
				margin:0,
				
				loop:true,
				autoplay:true,
				smartSpeed:1000,
				
				//nav:false,
				//navText:["<i class='fa fa-angle-left'></i>","<i class='fa fa-angle-right'></i>"],
				
				dots:false,
				autoplayHoverPause:false,
			
				responsiveClass:true,
					responsive:{
						0:{
							items:1
						},
						640:{
							items:2
						},
						992:{
							items:3
						}
					}
				
				
			});

		// iii. .brand-item (carousel)
		
			$('.brand-item').owlCarousel({
				items:6,
				loop:true,
				smartSpeed: 1000,
				autoplay:true,
				dots:false,
				autoplayHoverPause:false,
				responsive:{
						0:{
							items:2
						},
						415:{
							items:2
						},
						600:{
							items:3
						},
						1000:{
							items:6
						}
					}
				});
				
				
				$('.play').on('click',function(){
					owl.trigger('play.owl.autoplay',[1000])
				})
				$('.stop').on('click',function(){
					owl.trigger('stop.owl.autoplay')
				})

	// 4. Dynamic model selection based on make
		var modelsByMake = {
			'default': ['model'],
			'bmw': ['x1 sdrive', 'x5 xdrive35d', 'm6 convertible', '318i (f30)'],
			'chevrolet': ['camaro zl1', 'camaro 2.0l turbo'],
			'infiniti': ['q70 hybrid'],
			'lamborghini': ['huracan lp610-4'],
			'audi': ['rs4'],
			'ferrari': ['458 italia'],
			'dodge': ['challenger srt hellcat redeye widebody jailbreak edition'],
			'toyota': ['gr corolla'],
			'porsche': ['cayman s']
		};

		$('#make-select').change(function(){
			var selectedMake = $(this).val();
			var modelSelect = $('#model-select');
			modelSelect.empty();
			modelSelect.append('<option value="default">model</option>');
			if (modelsByMake[selectedMake]) {
				modelsByMake[selectedMake].forEach(function(model) {
					modelSelect.append('<option value="' + model.replace(/\s+/g, '-').toLowerCase() + '">' + model + '</option>');
				});
			}
		});

		function normalizeText(text) {
			return text.trim().toLowerCase().replace(/\s+/g, ' ');
		}

		function priceFromText(text) {
			var price = 0;
			if (!text || text.indexOf('no available market price') > -1) {
				return 0;
			}
			var clean = text.replace(/[₱,]/g, '').toLowerCase().trim();
			if (clean.indexOf('m') > -1) {
				price = parseFloat(clean.replace('m', '').trim()) * 1000000;
			} else if (clean.indexOf('k') > -1) {
				price = parseFloat(clean.replace('k', '').trim()) * 1000;
			} else {
				price = parseFloat(clean) || 0;
			}
			return price;
		}

		function lookUpBodyStyle(modelKey) {
			var map = {
				'x1 sdrive': 'suv',
				'x5 xdrive35d': 'suv',
				'm6 convertible': 'coupe',
				'camaro zl1': 'coupe',
				'camaro-2.0l-turbo': 'coupe',
				'huracan lp610-4': 'sports',
				'rs4': 'sedan',
				'q70 hybrid': 'sedan',
				'318i-(f30)': 'sedan',
				'challenger srt hellcat redeye widebody jailbreak edition': 'coupe',
				'gr corolla': 'hatchback',
				'458-italia': 'sports',
				'cayman-s': 'sports'
			};
			return map[modelKey] || 'unknown';
		}

		function lookUpCondition(modelKey) {
			var map = {
				'x1 sdrive': 'used',
				'x5 xdrive35d': 'used',
				'm6 convertible': 'used',
				'camaro zl1': 'low_mileage',
				'camaro-2.0l-turbo': 'low_mileage',
				'huracan lp610-4': 'used',
				'rs4': 'used',
				'q70 hybrid': 'used',
				'318i-(f30)': 'used',
				'challenger srt hellcat redeye widebody jailbreak edition': 'brand_new',
				'gr corolla': 'brand_new',
				'458-italia': 'used',
				'cayman-s': 'used'
			};
			return map[modelKey] || 'used';
		}

		function priceCategory(amount) {
			if (amount <= 1000000) return 'low';
			if (amount <= 2000000) return 'medium';
			return 'high';
		}

		$('.model-search-btn').click(function(event){
			event.preventDefault();

			var yearFilter = $('#year-select').val();
			var makeFilter = $('#make-select').val();
			var modelFilter = $('#model-select').val();
			var bodyFilter = $('#body-style-select').val();
			var conditionFilter = $('#condition-select').val();
			var priceFilter = $('#price-select').val();

			$('.single-featured-cars').each(function(){
				var card = $(this);
				var title = normalizeText(card.find('.featured-cars-txt h2').text());
				var yearText = card.find('.featured-model-info p').text();
				var yearMatch = yearText.match(/model:\s*(\d{4})/i);
				var cardYear = yearMatch ? yearMatch[1] : '';
				var cardMake = (title.split(' ')[0] || '').toLowerCase();
				var modelName = title.replace(cardMake, '').trim();
				var modelKey = modelName;
				var cardBody = lookUpBodyStyle(modelKey);
				var cardCondition = lookUpCondition(modelKey);
				var cardPrice = priceFromText(card.find('.featured-cars-txt h3').text());
				var cardPriceCategory = priceCategory(cardPrice);

				var show = true;

				if (yearFilter !== 'default' && cardYear !== yearFilter) show = false;
				if (makeFilter !== 'default' && cardMake !== makeFilter) show = false;
var modelNormalized = modelName.replace(/\s+/g, '-').toLowerCase();
			if (modelFilter !== 'default') {
				if (modelNormalized !== modelFilter && modelNormalized.indexOf(modelFilter) !== 0 && modelNormalized.indexOf('-'+modelFilter) === -1) {
					show = false;
				}
			}
				if (bodyFilter !== 'default' && cardBody !== bodyFilter) show = false;
				if (conditionFilter !== 'default' && cardCondition !== conditionFilter) show = false;
				if (priceFilter !== 'default' && cardPriceCategory !== priceFilter) show = false;

				card.parent().toggle(show);
			});

			var visibleFeatured = $('.single-featured-cars:visible');
			if (visibleFeatured.length > 0) {
				$('#no-results-message').hide();
			} else {
				$('#no-results-message').show();
			}
			$('html, body').animate({
				scrollTop: $('#featured-cars').offset().top - 20
			}, 700);
		});

});