/* DODO сайт — натиснеш ли „Изтегли“ (за която и да е система), тегленето тръгва
   и страницата сама се плъзга до урока „Как да инсталираш DODO“ с отворен таб за твоята система. */
(function () {
	function osOf(a) {
		var k = a.getAttribute("data-download") || "", h = a.getAttribute("href") || "";
		if (k === "auto") k = /\.dmg/i.test(h) ? "mac" : /\.exe/i.test(h) ? "win" : /\.(deb|rpm)/i.test(h) ? "deb" : "";
		return k === "mac" ? "mac" : k === "win" ? "win" : (k === "deb" || k === "rpm") ? "linux" : "";
	}
	document.addEventListener("click", function (e) {
		var a = e.target.closest && e.target.closest("[data-download]");
		if (!a) return;
		var os = osOf(a);
		if (!os) return;                                   // още не е засякло системата → остава си както е
		setTimeout(function () {
			var tab = document.querySelector('.os-tab[data-os="' + os + '"]');
			if (tab && !tab.classList.contains("is-active")) tab.click();
			var sec = document.getElementById("install");
			if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
		}, 600);                                           // тегленето тръгва първо
	}, true);
})();
