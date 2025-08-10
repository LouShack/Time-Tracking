const data = {
  work: {
    "title": "Work",
    "timeframes": {
      "daily": {
        "current": 5,
        "previous": 7
      },
      "weekly": {
        "current": 32,
        "previous": 36
      },
      "monthly": {
        "current": 103,
        "previous": 128
      }
    }
  },
  play: {
    "title": "Play",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 2
      },
      "weekly": {
        "current": 10,
        "previous": 8
      },
      "monthly": {
        "current": 23,
        "previous": 29
      }
    }
  },
  study: {
    "title": "Study",
    "timeframes": {
      "daily": {
        "current": 0,
        "previous": 1
      },
      "weekly": {
        "current": 4,
        "previous": 7
      },
      "monthly": {
        "current": 13,
        "previous": 19
      }
    }
  },
  exercise: {
    "title": "Exercise",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 1
      },
      "weekly": {
        "current": 4,
        "previous": 5
      },
      "monthly": {
        "current": 11,
        "previous": 18
      }
    }
  },
  social: {
    "title": "Social",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 3
      },
      "weekly": {
        "current": 5,
        "previous": 10
      },
      "monthly": {
        "current": 21,
        "previous": 23
      }
    }
  },
  self_care: {
    "title": "Self Care",
    "timeframes": {
      "daily": {
        "current": 0,
        "previous": 1
      },
      "weekly": {
        "current": 2,
        "previous": 2
      },
      "monthly": {
        "current": 7,
        "previous": 11
      }
    }
  }

}

let activeBtnId = "daily";

const dailyBtn = document.getElementById("daily");
const weeklyBtn = document.getElementById("weekly");
const monthlyBtn = document.getElementById("monthly");


function myFunction(timeRange = "daily") {
  const parentdiv = document.getElementById("stuff");

  if (activeBtnId !== timeRange) {
    document.getElementById(activeBtnId).classList.remove("active-button");
  } else {
    document.getElementById(timeRange).classList.remove("active-button");
  }
  activeBtnId = timeRange

  document.getElementById(timeRange).className += " active-button";

  const conciseListTimeChange = (
    timeRange === "daily" ? "Yesterday"
      : timeRange === "weekly" ? "Last Week"
        : "Last Month");

  parentdiv.innerHTML = `${Object.entries(data).map(([key, value]) => {
    key === "self_care" ? key = "self-care" : key;


    return (`<div class="${key} data">
          <img src="/images/icon-${key}.svg" alt="${value.title} icon" class="icon" />
          <div class="${key}1 all-boxes">
            <h4>
              ${value.title}
              <span class="ellip">
              <img src="images/icon-ellipsis.svg"/>
              </span>
            </h4>
            <ul class="list${key.slice(0, 1)} bigf">
              <li>${value.timeframes[timeRange].current} hrs</li>
              <li>${conciseListTimeChange} - ${value.timeframes[timeRange].previous} hrs</li>
            </ul>
          </div>
        </div>`)
  }).join("")}`;
}

dailyBtn.addEventListener("click", () => myFunction("daily"));
weeklyBtn.addEventListener("click", () => myFunction("weekly"));
monthlyBtn.addEventListener("click", () => myFunction("monthly"));


document.addEventListener("readystatechange", () => myFunction("daily"));