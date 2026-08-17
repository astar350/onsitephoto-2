document.addEventListener('DOMContentLoaded', function(event)
{
   var headerMenu_dropdownToggle = document.querySelectorAll('#headerMenu .dropdown-toggle');
   headerMenu_dropdownToggle.forEach(item => 
   {
      var dropdown = new bootstrap.Dropdown(item, {popperConfig:{placement:item.getAttribute('data-bs-placement')}});
   });
   var headerMenu_dropdown = document.querySelectorAll('#headerMenu .dropdown');
   headerMenu_dropdown.forEach(item => 
   {
      item.addEventListener('shown.bs.dropdown', function(e)
      {
         e.currentTarget.classList.add('show');
      });
      item.addEventListener('hidden.bs.dropdown', function(e)
      {
         e.currentTarget.classList.remove('show');
      });
   });
   document.addEventListener('click', function (e)
   {
      var isChildOfDropdownMenu = false;
      var target = e.target;
      while (target !== null)
      {
         if (target.classList && target.classList.contains('headerMenu-navbar-collapse') && target.classList.contains('show'))
         {
            isChildOfDropdownMenu = true;
            break;
         }
         target = target.parentNode;
      }
      if (isChildOfDropdownMenu)
      {
         if (e.target.tagName.toLowerCase() === 'a' && !e.target.classList.contains('dropdown-toggle'))
         {
            const dropdownMenu = document.querySelector('.headerMenu-navbar-collapse');
            if (dropdownMenu)
            {
               const collapseInstance = bootstrap.Collapse.getInstance(dropdownMenu);
               if (collapseInstance)
               {
                  collapseInstance.hide();
               }
            }
         }
      }
   });
});
$(document).ready(function()
{
   $("a[href*='#headerLayoutGrid1']").click(function(event)
   {
      event.preventDefault();
      $('html, body').stop().animate({ scrollTop: $('#wb_headerLayoutGrid1').offset().top }, 600, 'easeInSine');
   });
   function skrollrInit()
   {
      skrollr.init({forceHeight: false, mobileCheck: function() { return false; }, smoothScrolling: false});
   }
   skrollrInit();
   $('body').on('click','[data-ecommerce-platform="paypal"]', function(e)
   {
      e.preventDefault();
      var url = "https://www.paypal.com/cgi-bin/webscr?add=1&cmd=";
      url += $(this).attr('data-cmd');
      url += "&business=";
      url += encodeURIComponent($(this).attr('data-business'));
      url += "&item_name=";
      url += encodeURIComponent($(this).attr('data-item-name'));
      url += "&item_number=";
      url += encodeURIComponent($(this).attr('data-item-number'));
      url += "&amount=";
      url += encodeURIComponent($(this).attr('data-amount'));
      url += "&currency_code=";
      url += encodeURIComponent($(this).attr('data-currency-code'));
      if ($(this).attr('data-quantity'))
      {
         url += "&quantity=";
         url += encodeURIComponent($(this).attr('data-quantity'));
      }
      url += "&shipping=";
      url += encodeURIComponent($(this).attr('data-shipping'));
      url += "&shipping2=";
      url += encodeURIComponent($(this).attr('data-shipping2'));
      url += "&handling=";
      url += encodeURIComponent($(this).attr('data-handling'));
      url += "&no_shipping=";
      url += encodeURIComponent($(this).attr('data-no_shipping'));
      url += "&return=";
      url += encodeURIComponent($(this).attr('data-success-url'));
      url += "&cancel_return=";
      url += encodeURIComponent($(this).attr('data-cancel-url'));
      window.open(url, '_click');
   });
});
