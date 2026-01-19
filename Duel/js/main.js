$(document).ready(function(){
	var timer1;
	var timer2;
	var h = Math.random()*650;
	var w = Math.random()*222;
	var score = 0;
	var score2 = 0;
		$('img[name="tank1"]').css('left',w+'px');
//		$('img[name="toop1"]').css('left',w+150+'px');
//		$('img[name="toop1"]').css('bottom',h+17+'px');
		$('img[name="tank1"]').css('bottom',h+'px');
		$('img[name="tank1"]').show();
		$('img[name="tank2"]').css('right',w+'px');
//		$('img[name="toop2"]').css('right',w+150+'px');
//		$('img[name="toop2"]').css('bottom',h+17+'px');
		$('img[name="tank2"]').css('bottom',h+'px');
		$('img[name="tank2"]').show();
	
//	setInterval(function(){
//		var lt =parseFloat($('img[name="toop1"]').css('left'));
//		var bt =parseFloat($('img[name="toop1"]').css('bottom'));
//		var lt2 =parseFloat($('img[name="tank1"]').css('left'));
//		var bt2 =parseFloat($('img[name="tank1"]').css('bottom'));
//		if(lt2<=lt && lt<=lt2+150 && bt2<=bt && bt<=bt2+67){
//			score++;
//			$('#score span').text(score);
//			$('img[name="toop1"]').css('left',0);
//			$('img[name="toop1"]').css('bottom',0);
//			$('img[name="toop1"]').hide();
//			clearInterval(timer1);
//		}
//	})
	setInterval(function(){
		var lt =parseFloat($('img[name="toop1"]').css('left'));
		var rt =parseFloat($('img[name="toop2"]').css('right'));
		if(lt>860){
		clearInterval(timer1);
		$('img[name="toop1"]').css('left',0);
		$('img[name="toop1"]').css('bottom',0);
		$('img[name="toop1"]').hide();
		}
		if(rt>860){
		clearInterval(timer1);
		$('img[name="toop2"]').css('right',0);
		$('img[name="toop2"]').css('bottom',0);
		$('img[name="toop2"]').hide();
		}
		var lt1 =parseFloat($('img[name="toop1"]').css('left'));
		var bt =parseFloat($('img[name="toop1"]').css('bottom'));
		var lt2 =parseFloat($('img[name="tank1"]').css('left'));
		var bt2 =parseFloat($('img[name="tank1"]').css('bottom'));
		if(lt2<=lt1 && lt1<=lt2+150 && bt2<=bt && bt<=bt2+67){
			score++;
			$('#score span').text(score);
			$('img[name="toop1"]').css('left',0);
			$('img[name="toop1"]').css('bottom',0);
			$('img[name="toop1"]').hide();
			clearInterval(timer1);
		}
			
		
	})
	setInterval(function(){
		var lt =parseFloat($('img[name="toop2"]').css('right'));
		var bt =parseFloat($('img[name="toop2"]').css('bottom'));
		var lt2 =parseFloat($('img[name="tank2"]').css('right'));
		var bt2 =parseFloat($('img[name="tank2"]').css('bottom'));
		if(lt2<=lt && lt<=lt2+150 && bt2<=bt && bt<=bt2+67){
			if(bt2<=bt && bt<=bt2+70){
			score2++;
			$('#score2 span').text(score2);
			}
			$('img[name="toop2"]').css('right',0);
			$('img[name="toop2"]').css('bottom',0);
			$('img[name="toop2"]').hide();
			clearInterval(timer2);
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
//		anouther tank
		if(event.key=='Enter'){
			var left2 =parseFloat($('img[name="tank2"]').css('right'));
			var bottom2 =parseFloat($('img[name="tank2"]').css('bottom'));
			
			$('img[name="toop2"]').css('right',left2+150+'px');
			$('img[name="toop2"]').css('bottom',bottom2+17+'px');
			
			$('img[name="toop2"]').show();
			timer2 = setInterval(function(){
				
				var rt2 =parseFloat($('img[name="toop2"]').css('right'));
				rt2 += 15;   //lt = lt + 15
				$('img[name="toop2"]').css('right',rt2+'px');
			},20);
			
		}
		else{
			var right = $('img[name="tank2"]').css('right');
		right= right.replace('px','');
		right = parseFloat(right);

		
		if(event.key=='d' && right>10){
			right = right - 20;
		}
		else if(event.key=='a' && right<222){
			right = right + 20;
		}
		$('img[name="tank2"]').css('right',right+'px');
		
		
		
		var bottom3 = $('img[name="tank2"]').css('bottom');
		bottom3= bottom3.replace('px','');
		bottom3 = parseFloat(bottom3);

		
		if(event.key=='w' && bottom3 < 650){
			bottom3 = bottom3 + 20;
		}
		else if(event.key=='s' && bottom3 >8){
			bottom3 = bottom3 - 20;
		}
		$('img[name="tank2"]').css('bottom',bottom3+'px');
		}
	})
	
});