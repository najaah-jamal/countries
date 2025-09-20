var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var _this = this;
var container = document.getElementById("countriesContainer");
//Soo dejinta (fetch) xogta dalalka ka socota API-ga, kadibna ku soo bandhigida page-ka.
//fetch(url)promise marka xogta serverka laga soo qadanaayo isla markiiba lama helaayo, waxadu baahantay function gaar ah si aad u maamusho xogtaas. (async)waa mid utagan in lagu calaamadiyo si loo sameeyo asynchronous function.
var fetchCountries = function () { return __awaiter(_this, void 0, void 0, function () {
    var response, data, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, fetch(// response waa object-ka ka yimid fetch.
                    "https://restcountries.com/v3.1/independent?status=true")];
            case 1:
                response = _a.sent();
                console.log("Status:", response.status);
                //  waa boolean ka turjumaya: (true / false).
                if (!response.ok)
                    throw new Error("API failed!");
                return [4 /*yield*/, response.json()];
            case 2:
                data = _a.sent();
                console.log("Sample country:", data[0]); //awaite xogta ha la soo celiyo
                // tusaale country-ga koowaad, si loo hubiyo xogta.
                data.sort(function (a, b) { return a.name.common.localeCompare(b.name.common); });
                //sort()  erray :waxay isbarbar dhigtaa laba string si alphabetically,
                data.forEach(function (country) {
                    var _a, _b;
                    var card = document.createElement("div");
                    card.className =
                        "bg-white shadow-md rounded-lg overflow-hidden border hover:shadow-lg transition";
                    var img = document.createElement("img");
                    img.className = "w-full h-40 object-cover";
                    img.src = country.flags.png || country.flags.svg || "";
                    img.alt = country.name.common;
                    var info = document.createElement("div");
                    info.className = "p-4";
                    var nameEl = document.createElement("h2");
                    nameEl.className = "text-lg font-bold text-gray-700";
                    nameEl.textContent = country.name.common;
                    var areaEl = document.createElement("p");
                    areaEl.className = "text-sm text-gray-500 mt-1";
                    areaEl.textContent = "Area: ".concat((_b = (_a = country.area) === null || _a === void 0 ? void 0 : _a.toLocaleString()) !== null && _b !== void 0 ? _b : "N/A", " km\u00B2");
                    info.appendChild(nameEl);
                    info.appendChild(areaEl);
                    card.appendChild(img);
                    card.appendChild(info);
                    container.appendChild(card);
                });
                return [3 /*break*/, 4];
            case 3:
                error_1 = _a.sent();
                console.error("Error fetching countries:", error_1);
                container.innerHTML = "<p class=\"text-red-500\">Failed to load countries.</p>";
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); };
fetchCountries();
