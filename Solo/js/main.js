$(document).ready(function(){
	var timer1;
	var h = Math.random()*650;
	var ht2 = Math.random()*650;
	var w = Math.random()*222;
	var score = 0;
		$('img[name="tank1"]').css('left',w+'px');
		$('img[name="toop1"]').css('left',w+150+'px');
		$('img[name="toop1"]').css('bottom',h+17+'px');
		$('img[name="tank1"]').css('bottom',h+'px');
		$('img[name="target1"]').css('bottom',ht2+'px');
		$('img[name="tank1"]').show();
		
	setInterval(function(){
		var ht2 = Math.random()*650;
		$('img[name="target1"]').css('bottom',ht2);
	},4000)
	
	setInterval(function(){
		var lt =parseFloat($('img[name="toop1"]').css('left'));
		if(lt>1480){
			$('img[name="toop1"]').hide();
			var bt =parseFloat($('img[name="toop1"]').css('bottom'));
			var bt2 =parseFloat($('img[name="target1"]').css('bottom'));
			if(bt2<=bt && bt<=bt2+70){
			score++;
			$('#score span').text(score);
			}
			$('img[name="toop1"]').css('left',0);
			$('img[name="toop1"]').css('bottom',0);
			clearInterval(timer1);
		}
	})
	
	
	$(document).keydown(function(event){
		
		if(event.keyCode==32){
			var left1 =parseFloat($('img[name="tank1"]').css('left'));
			var bottom1 =parseFloat($('img[name="tank1"]').css('bottom'));
			
			$('img[name="toop1"]').css('left',left1+150+'px');
			$('img[name="toop1"]').css('bottom',bottom1+17+'px');
			
			$('img[name="toop1"]').show();
			timer1 = setInterval(function(){
				
				var lt =parseFloat($('img[name="toop1"]').css('left'));
				lt += 15;   //lt = lt + 15
				$('img[name="toop1"]').css('left',lt+'px');
			},20);
			
		}
		else{
			var left = $('img[name="tank1"]').css('left');
		left= left.replace('px','');
		left = parseFloat(left);

		
		if(event.key=='ArrowLeft' && left>10){
			left = left - 20;
		}
		else if(event.key=='ArrowRight' && left<222){
			left = left + 20;
		}
		$('img[name="tank1"]').css('left',left+'px');
		
		
		
		var bottom = $('img[name="tank1"]').css('bottom');
		bottom= bottom.replace('px','');
		bottom = parseFloat(bottom);

		
		if(event.key=='ArrowUp' && bottom < 650){
			bottom = bottom + 20;
		}
		else if(event.key=='ArrowDown' && bottom >8){
			bottom = bottom - 20;
		}
		$('img[name="tank1"]').css('bottom',bottom+'px');
		}
	})
	
});