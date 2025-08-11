// Simple UI interactivity saved to localStorage so you can preview across pages
$(function(){
  // Theme selection
  $('.select-theme').on('click', function(e){
    $('.select-theme').removeClass('btn-primary active').addClass('btn-outline-primary');
    $(this).removeClass('btn-outline-primary').addClass('btn-primary active');
    localStorage.setItem('cn_theme', $(this).data('theme'));
  });

  $('#saveTheme').on('click', function(){
    const t = localStorage.getItem('cn_theme') || 'orange';
    alert('Theme \"' + t + '\" saved for preview.');
  });

  // Load selected theme on pages (visual indicator)
  const selected = localStorage.getItem('cn_theme');
  if(selected){
    // small visual cue: change navbar brand color on pages
    if(selected === 'orange') $('.navbar-brand').css('color', '#ff6a00');
    if(selected === 'turquoise') $('.navbar-brand').css('color', '#16c3b9');
    if(selected === 'blue') $('.navbar-brand').css('color', '#1e90ff');
  }

  // Save step 2 data
  $('#saveStep2').on('click', function(){
    const data = {
      productType: $('#productType').val(),
      category: $('#category').val(),
      subcats: $('#subcats').val(),
      desc: $('#shopDesc').val()
    };
    localStorage.setItem('cn_step2', JSON.stringify(data));
    alert('Product info saved locally.');
  });

  // Show confirmation on selecting plan
  $('.select-plan').on('click', function(){
    $('.select-plan').removeClass('btn-success active').addClass('btn-outline-success');
    $(this).removeClass('btn-outline-success').addClass('btn-success active');
    localStorage.setItem('cn_plan', $(this).data('plan'));
  });

  $('#finish').on('click', function(){
    const theme = localStorage.getItem('cn_theme') || 'orange';
    const step2 = localStorage.getItem('cn_step2') || '{}';
    const plan = localStorage.getItem('cn_plan') || 'Plan 1';
    alert('Onboarding saved.\nTheme: ' + theme + '\nPlan: ' + plan + '\nProduct info: ' + step2);
  });
});
