if(
!window.jQuery
)
{
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js';
    document.getElementsByTagName('head')[0].appendChild(script);
}
