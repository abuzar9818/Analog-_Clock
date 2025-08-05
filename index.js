setInterval(() => {
    d = new Date();
    h = d.getHours();  
    m = d.getMinutes();
    s = d.getSeconds();

    hRotation = 30 * h + m / 2; // 360 degrees / 12 hours = 30 degrees per hour
    mRotation = 6 * m; // 360 degrees / 60 minutes = 6 degrees per minute
    sRotation = 6 * s; // 360 degrees / 60 seconds =    6 degrees per second

    hour.style.transform = `rotate(${hRotation}deg)`;
    minute.style.transform = `rotate(${mRotation}deg)`;
    second.style.transform = `rotate(${sRotation}deg)`;
    
},1000)
  