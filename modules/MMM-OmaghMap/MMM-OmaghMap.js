Module.register("MMM-OmaghMap", {
 defaults:{latitude:54.6003,longitude:-7.2984,zoom:11,width:300,height:180},
 getScripts(){return ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];},
 getStyles(){return ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"];},
 getDom(){const el=document.createElement("div");el.style.width=this.config.width+"px";el.style.height=this.config.height+"px";setTimeout(()=>{if(!el.isConnected||typeof L==="undefined")return;const map=L.map(el,{zoomControl:false,dragging:false,scrollWheelZoom:false,doubleClickZoom:false,keyboard:false,touchZoom:false}).setView([this.config.latitude,this.config.longitude],this.config.zoom);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);},1000);return el;}
});
