<script>
$(document).ready(function(){
  $('.slider-home-noticias').slick({
    dots: true,
    arrows: false,
    appendDots:'.slider-dots-wrapper',
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    fade: false,
    cssEase: 'cubic-bezier(0.16, 1, 0.3, 1)',
    speed: 400,
    infinite: false,
    centerMode: false,
    variableWidth: false,
    swipeToSlide: true,
    focusOnSelect: true,
    responsive: [          
          {
            breakpoint: 991,
            settings: {
              slidesToShow: 3,
            }
          },
          
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2,
            }
          },
          
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
            }
          }
      ]
      });
});

// Usar setas dos sliders no webflow
  
// Slider-home-noticias

  $('#home-noticias-next').on('click', function(){
    $('.slider-home-noticias').slick("slickNext");
  });


  $('#home-noticias-prev').on('click', function(){
    $('.slider-home-noticias').slick("slickPrev");
  });
  
// Add 'disabled' class to 'slider-arrow-prev' on first slide and to 'slider-arrow-next' on last slide.
  
  
  $('.slider-home-noticias').on('afterChange', function(event, slick, currentSlide) {    
  console.log(currentSlide);


    //If we're on the first slide hide the Previous button and show the Next
    if (currentSlide === 0) {
      $('.slider-arrow-prev').addClass('disabled');
      $('.slider-arrow-next').removeClass('disabled');
    }
    else {
      $('.slider-arrow-prev').removeClass('disabled');
    }
    
    //If we're on the last slide hide the Next button.
    if (currentSlide >= slick.slideCount - slick.options.slidesToShow) {
  		$('.slider-arrow-next').addClass('disabled');
		}

  });

</script>