// ---------- PAGE NAVIGATION ----------

function hideAllPages() {
    document.getElementById("welcomePage").classList.remove("active");
    document.getElementById("introPage").classList.remove("active");
    document.getElementById("lettersPage").classList.remove("active");
    document.getElementById("letterContainer").classList.remove("active");
}

function showIntro() {
    hideAllPages();
    document.getElementById("introPage").classList.add("active");
}

function showLetters() {
    hideAllPages();
    document.getElementById("lettersPage").classList.add("active");
}

function backToLetters() {
    hideAllPages();
    document.getElementById("lettersPage").classList.add("active");
}

// ---------- LETTERS - SIRF 5 FOR ZEESHAN ----------

const letters = {

1: `
<h2>🤍 Open when you miss me...</h2>
<p>
Jnb Zeeshan Shb,
<br><br>
If you're reading this, I guess uhh are missing meh... and honestly I'm missing uhh too. ❤️
<br><br>
Tum waqi mujhy miss kr rahy ho kia?? Huh?? 🥹
<br><br>
Close your eyes for a second and imagine we're sitting together and I'm smiling at uhh... That's exactly what I'm doing right now.
<br><br>
Apna bohat zayada khayal rakha kro... ❤️
<br><br>
I'll be waiting to hear all about how much uhh missed meh.
<br><br>
With love, always.
<br>
<b>YOUR MUHTARMA ❤️</b>
</p>
`,

2: `
<h2>💖 Open when you want to know why I like you...</h2>
<p>
Jnb Zeeshan Shb,
<br><br>
There isn't just one reason I like you — but when uhh make me feel special, at that moment I feel myself valuable. ❤️
<br><br>
Jab tum mujhy izzat dety ho jesy haq ha...
<br><br>
Jab tum payar krty ho...
<br><br>
Jab tum mery aik bar kheny pr kam kr dety ho...
<br><br>
Jab tum meri aik awaz pr aty ho...
<br><br>
Jab tum mujhy dekh kr smile pass krty ho...
<br><br>
Jab tum meri tareef krty ho...
<br><br>
Tumhy khayal ha mera, tum khayal rakhty ho mera.
<br><br>
Uh are incredible.
Uh inspire me.
Uh are stronger than you think.
Uh are exceptionally kind.
Uh have a beautiful heart.
Uh have a rare soul.
Uh are genuine.
Uh have an admirable personality.
Uh are someone I truly look up to.
Uh mean so much to me.
<br><br>
With love, always.
<br>
<b>YOUR MUHTARMA ❤️</b>
</p>
`,

3: `
<h2>🤗 Open when you need a hug...</h2>
<p>
Jnb Zeeshan Shb,
<br><br>
This note can't replace a real hug, but just imagine I'm saying... "Everything will be okay. Paryshan nahi hua kro. Sub kuch theek ho jayega Insha'Allah. Ma apky sath hun." ❤️
<br><br>
Sometimes life gets heavy, and we all need someone to remind us that everything won't stay difficult forever.
<br><br>
So if you're reading this because today feels hard, then imagine I'm right there beside uhh, reminding uhh to never lose hope.
<br><br>
Take a deep breath, smile a little for me, and remember...
<br><br>
No matter how difficult today feels, it won't last forever.
And no matter how far I am...
You'll always have a place in my heart.
<br><br>
With love, always.
<br>
<b>YOUR MUHTARMA ❤️</b>
</p>
`,

4: `
<h2>🌧️ Open when you're having a bad day...</h2>
<p>
Jnb Zeeshan Shb,
<br><br>
Bury din aty hain to achy din b zarur aty hain. Humy Allah pr pura yaqeen ha, mayoos nahi hoty. ❤️
<br><br>
Many aj tak tum jesa strong larka nahi dekha. You've faced so much in your life, and I know it wasn't easy. Ma smjh sakti hun... but look, Insha'Allah bohat jald achy din bhi tumhara intezar kr rhy hain.
<br><br>
Tum lakhon logo sy bahtareen ho.
Tum bohat achy insan ho.
<br><br>
I truly appreciate you and all the struggles you've gone through. They've made you stronger, wiser, and the amazing person you are today.
<br><br>
Himmat sy kam lo... Sambhalo khud ko...
<br><br>
One difficult day can never take away the wonderful person you are.
Better days are coming.
<br><br>
Just don't stop believing in yourself... and don't stop believing in Allah's plans.
<br><br>
🤍 Insha'Allah, everything will be okay.
<br><br>
With love, always.
<br>
<b>YOUR MUHTARMA ❤️</b>
</p>
`,

5: `
<h2>🎂 Open it on your next birthday...</h2>
<p>
Jnb Zeeshan Shb, Happy Birthday, once again. ❤️<br><br>
If you're reading this, it means a whole year has passed since I gave you these little letters. I wonder how many of them made you smile, comforted you on difficult days, or simply reminded you that someone was thinking about you. I truly hope they did. This year, I hope you grew into an even stronger, happier, and more confident version of yourself. I hope now you found happiness in the little moments too. Thank you for letting me be a small part of your journey. Knowing you has been one of the beautiful parts of my life, and I genuinely appreciate the person you are. You're kind, thoughtful, and far more special than you probably realize. As you begin another year of your life, never stop believing in yourself. Keep smiling 😊 And if, after a whole year, this letter still brings a smile to your face, then my little birthday gift has done exactly what I hoped it would.
</p>
<p>
Happy Birthday. I hope this year brings you peace, success, good health, and countless reasons to smile...
</p>
<p>
With love, always. YOUR MUHTARMA❤️
</p>
`,

};

// ---------- OPEN LETTER ----------

function openLetter(number){
hideAllPages();
document.getElementById("letterContainer").classList.add("active");
document.getElementById("letterContent").innerHTML = letters[number];
}