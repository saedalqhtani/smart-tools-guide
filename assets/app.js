// Directory filter + placeholder guard (no external calls)
(function(){
  var btns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.tool-card');
  var none = document.querySelector('.no-results');
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      btns.forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');
      var f = b.getAttribute('data-filter'), shown = 0;
      cards.forEach(function(c){
        var ok = (f === 'all' || c.getAttribute('data-category') === f);
        c.hidden = !ok; if (ok) shown++;
      });
      if (none) none.hidden = shown !== 0;
    });
  });
})();
