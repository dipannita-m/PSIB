const TEAM_META = {"team": "Post Sale - Inbound", "month": "November 2026", "params": ["ss", "etq", "prob", "sol", "fu", "tag"]};
const AGENTS = {
 "mazian": {
  "name": "Mazia_N",
  "initials": "MN",
  "color": "#0891b2",
  "cq": 94,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 2,
  "params": {
   "ss": 2,
   "etq": 0,
   "prob": 0,
   "sol": 0,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the 15-Day Exchange case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Monotone / low energy flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Bring energy and vary your tone. A lively voice keeps the customer engaged and reassured."
   }
  ],
  "cases": [
   {
    "query": "15-Day Exchange",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "RTO was to be raised for the Order but the product has been delivered and Cx needs to have the product picked up . JC checked nd raised an New pick up and TAT informed . Amount will be added to Cx profile , Cx agreed . Need to owe paology for the delay and error in the process happened."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to go with 15 days MB and call was trasfered , Retention checked but needs to be tried well and Cx needs refund only pick up raised . BOD."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work!!"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "customer reported a quality issue with a Shaya product. The agent should avoid using native slang and maintain an engaging, energetic tone rather than sounding monotonous on the call."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to refund JC pitched for exchage Agent assited the cx with exchage."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer requested a money-back refund due to a sizing issue with the Shaya product. Although the JC pitched a profile balance credit, the customer declined and insisted on a refund."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    4
   ],
   "etq": [],
   "prob": [],
   "sol": [],
   "fu": [],
   "tag": []
  }
 },
 "nitheeshr": {
  "name": "Nitheesh_R",
  "initials": "NR",
  "color": "#2563eb",
  "cq": 94,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 4,
  "params": {
   "ss": 1,
   "etq": 1,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Tagging / wrap time-out flagged in 2 of 6 audits, for example on the Order Cancellation case (Call). Tag every call correctly before wrap time ends."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Order Cancellation case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Rushing the customer flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Do not hurry the call to a close. Confirm the customer is fully clear on the resolution first."
   }
  ],
  "cases": [
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for the Cancellation and the refund has been refunded back to Profile balance and now the CX needs the refund to the source . JC checked for the Retention but Cx needs refund only and process informed and informed Cx to add the Bank account details in teh CL App. Cx areed . Refund TAT needs to be informed more clearly . BOD."
   },
   {
    "query": "Order Cancellation",
    "score": 69,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an Cancellation for the Order placed and needs refund . Refund has been raised to Profile balance but Cx needs refund to source . Need to check the reason for the cancellation and not retention on call . Tagging missed ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work!!"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx order was not delivered cx requested for money back JC pitched for exchage. Also the refund process was explined to cx ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer requested an online return for her Shaya bracelet due to a lock issue and shared a video of the defect. Since the same design was out of stock for a replacement, she opted for a refund instead"
   },
   {
    "query": "Refund Status / Delay",
    "score": 94,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer requested to return a Shaya bracelet as it felt too heavy. The JC pitched a profile balance credit, which the customer declined, AOI: Allow the customer to finish speaking without interrupting or overpowering the conversation."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2
   ],
   "etq": [
    6
   ],
   "prob": [],
   "sol": [
    2
   ],
   "fu": [],
   "tag": [
    2
   ]
  }
 },
 "thejab": {
  "name": "Theja_B",
  "initials": "TB",
  "color": "#0d9488",
  "cq": 94,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 3,
  "params": {
   "ss": 1,
   "etq": 0,
   "prob": 0,
   "sol": 2,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Incomplete information flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Share the full picture: steps, timelines and what the customer should expect next."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Order Cancellation case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   }
  ],
  "cases": [
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Order delayed in Order delivery and JC checked and informed the details of the Tracking of the Order . Cx raised an cancellation and JC informed on CL Store . Dueto delay in delivery of the Order Cx wish to cancel the delivery and needs refund . JC tried for Retenion but Cx wish to have the same cancelled . TAT informed and Order cancelled . Need apology for the delay happened ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has cancelled the Order and needs refund but the Order is updated as crafting . Cx said that he will be making the purchasing the same from the store . JC checked the details . Order cancelled and refund TAT informed . Over all the call was fine . Tone sounded a little dull needs to work on the same ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work, reduce the rate of speech and be more clear on call."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx liked some other product in the app so she wanted to cancel the order & the refund policy was explined"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to return a Shaya bracelet as it felt too small on her hand. The JC should have checked and informed the customer whether returning the Shaya product was possible at the same store"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer called for pickup confirmation; the JC provided the details and informed him that a refund is not possible since a CTC amount was used for the order. The customer agreed, though he mentioned he had not been receiving updates regarding either the pickup or the refund status. should have informed the TAT as we will have from MB to exchange."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1
   ],
   "etq": [],
   "prob": [],
   "sol": [
    5,
    6
   ],
   "fu": [],
   "tag": []
  }
 },
 "raghuvanshr": {
  "name": "Raghuvansh_R",
  "initials": "RR",
  "color": "#c2410c",
  "cq": 91,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 4,
  "params": {
   "ss": 3,
   "etq": 0,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 3 of 6 audits, for example on the Return Initiation / Request case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Retention not attempted flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Offer exchange, alternatives or the retention options available before moving to cancellation or refund."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "CX has raised an return and informed that the product he has received not looks fine and wish to hav ethe same returned in MB and ythe JC was suppose to check for the Retention not tried and informed the return process . Need empathy on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an return for the product and Cx needs to know the update. Retention pitched and Cx was fine with the same . Cx said that she was looking for SHAYA Products and JC was informing TAH , needs to be avoided only valid probing needs to be done . Apology needed on call ."
   },
   {
    "query": "General",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to know an update on order delivery status, JC assited the cx with all details & assured the order will reach store as per EDD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer requested a return because his wife did not like the product. The JC advised opting for an exchange instead, clarifying that a refund is not possible since it was a store order."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention customer called regarding a delay in her home return pickup, and the JC advised her to visit the store if possible. The customer also requested a money-back to the original payment source."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    3
   ],
   "etq": [],
   "prob": [],
   "sol": [
    1
   ],
   "fu": [],
   "tag": []
  }
 },
 "ayeshat": {
  "name": "Ayesha_T",
  "initials": "AT",
  "color": "#db2777",
  "cq": 90,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 5,
  "params": {
   "ss": 3,
   "etq": 0,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Tagging / wrap time-out flagged in 2 of 6 audits, for example on the Refund Status / Delay case (Call). Tag every call correctly before wrap time ends."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Repair Status / Logistics case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Monotone / low energy flagged in 1 of 6 audits, for example on the General case (Call). Bring energy and vary your tone. A lively voice keeps the customer engaged and reassured."
   }
  ],
  "cases": [
   {
    "query": "Repair Status / Logistics",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Repair Status . Tagging Missed . JC Checked and informed the Status of the repair . Need to have apology for the delay in repair and dispatch ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 80,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know regarding the Profile balance of the Order . Tagging Missed . Order has been picked up and the same is on transit and Cx is irate due tonthe delay in getting the refund to Profile Balance . Cx is extreme irrate . Call back promised by the JC . Need apaology for the delay caused in refund ."
   },
   {
    "query": "General",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "Good work! Tone could be better."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "The customer mistakenly ordered two of the same pendant and requested to return one. The JC should have pitched an exchange for another product instead of processing a return."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to return the bracelet order JC pitched for exchange however the pitch could improve. & the refund was inicited for the cx."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention The customer wanted to return the Shaya earring due to a loose lock. Since other available pieces of the same design had the same defect and the customer declined an alternative product, a refund was initiated."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    3
   ],
   "etq": [],
   "prob": [],
   "sol": [
    4
   ],
   "fu": [],
   "tag": [
    2
   ]
  }
 },
 "mohammadsalmans": {
  "name": "Mohammadsalman_S",
  "initials": "MS",
  "color": "#b8860b",
  "cq": 90,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 5,
  "params": {
   "ss": 2,
   "etq": 0,
   "prob": 0,
   "sol": 2,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Tagging / wrap time-out flagged in 2 of 6 audits, for example on the General case (Call). Tag every call correctly before wrap time ends."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Monotone / low energy flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Bring energy and vary your tone. A lively voice keeps the customer engaged and reassured."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Over all a good Retention tried over the call but the Cx was looking for refund only and JC informed the process ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an 15 days MB and needs to know the status of the same. Need more retention effort on call . Need empathy on call ."
   },
   {
    "query": "General",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Good work!!"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention cx is not able to view the return option in the app of her shaya orders. as she had issue with the shaya product quality & the jewellery looked very used.Agent assisted the cx with the refund inicition."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention cx wanted to return & no one was connecting her for the same, JC pitched for the exchage cx denied the same, Cx requested for mb JC assited the cx with the same by raising new req the MB was delayed due to this"
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer wanted to return both products for a refund since the ordered other product after returning previous items. Ensure communication is clear, structured, and easy to follow so the customer is not left confused about the return and refund process. retention pitch could have been better."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    6
   ],
   "etq": [],
   "prob": [],
   "sol": [
    2,
    6
   ],
   "fu": [],
   "tag": [
    3
   ]
  }
 },
 "chanchals": {
  "name": "Chanchal_S",
  "initials": "CS",
  "color": "#be123c",
  "cq": 88,
  "audits": 1,
  "ncf": 0,
  "totalErrors": 1,
  "params": {
   "ss": 0,
   "etq": 0,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Incorrect information flagged in 1 of 1 audit, for example on the Return Initiation / Request case (Call). Verify before you share. If unsure, check the process note or ask a senior rather than guess."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention could have assisted the cx with RTO, insted of telling the cx to take the delivery. could have reduced the repeted call backs."
   }
  ],
  "paramCaseMap": {
   "ss": [],
   "etq": [],
   "prob": [],
   "sol": [
    1
   ],
   "fu": [],
   "tag": []
  }
 },
 "muzakirn": {
  "name": "Muzakir_N",
  "initials": "MN",
  "color": "#16a34a",
  "cq": 88,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 6,
  "params": {
   "ss": 1,
   "etq": 2,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 2
  },
  "aois": [
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Tagging / wrap time-out flagged in 2 of 6 audits, for example on the Order Tracking / Status case (Call). Tag every call correctly before wrap time ends."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Rushing the customer flagged in 1 of 6 audits, for example on the Delivery related case (Call). Do not hurry the call to a close. Confirm the customer is fully clear on the resolution first."
   }
  ],
  "cases": [
   {
    "query": "Refund Status / Delay",
    "score": 56,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for 15 days MB , Cx dont liked the product . Order no needs to be checked by the JC not to check with the Cx . Retention tried but Cx needs MB only . JC informed that he is getting an error in raising the pick up and Cx was asking that whether she can visit the store and have the product dropped and JC informed that the same will be picked upo from the CX address where as the store drop can been done . BOD . Need more apaology and hold time needs to be worked on ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "MTO Order delayed in delivery and Cx needs to know the Order dispatch ad delivery details . High value order . EDD informed and Cx was okay . Tagging Missed ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work!!"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to exchange a tarnished product after her previous return request was not processed on time while she was away for Diwali. she received repeted calls for pick up during that time. The JC assisted by raising a new exchange request incorrect dispositions selected this was exchange query"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to return a product as her request was not"
   },
   {
    "query": "Delivery related",
    "score": 94,
    "ncf": false,
    "date": "Call",
    "comment": "During WFH, please maintain a consistent, close distance from the microphone when speaking to the customer. this is tto prevent voice echo and ensure clear audio for the customer."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1
   ],
   "etq": [
    1,
    6
   ],
   "prob": [],
   "sol": [
    1
   ],
   "fu": [],
   "tag": [
    2,
    4
   ]
  }
 },
 "preetys": {
  "name": "Preety_S",
  "initials": "PS",
  "color": "#0e7490",
  "cq": 85,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 4,
  "params": {
   "ss": 2,
   "etq": 0,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing ownership phrases flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Use ownership statements such as 'I will check this for you' and positive phrasing instead of neutral or negative wording."
   },
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Ownership on resolution flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Take the issue end to end: confirm the next step, raise what is needed and tell the customer the timeline."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Failed Pick up issue and Cx was irate . Need more apology on call . Cx was not happy with the pick up procedure and , JC has raised the issue to the Logistics and informed the Cx that the picm up will be done asap . Need to use more positive phrases on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 38,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that the pick jup has been done for the SHAYA order but the same is not updated in App . SR raised by Shruthi and updated by back end like need to raise an New KF . JC informed that she iwll raise the issue with back end will get the issue resolved asap . Need aology and empathy on call . No SR raised by the JC , BOD. Tagging needs to be done in Pikc up coinfirmation and not in 15 Days MB ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "customer inquired about the delivery date for an undelivered order. Although an alternate contact number was updated for delivery, the logistics team uploaded a false delivery update. The agent also failed to show empathy during the interaction"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to return a bracelet as she felt the product was too thin. The JC assisted her with all the required details, and the customer confirmed she would return it at the store jc pitched for exchage but cx denied."
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted clarity on the (GWD), exchange, and buyback processes. The agent assisted by sharing all the required information, and the customer's query was completely addressed."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2
   ],
   "etq": [],
   "prob": [],
   "sol": [
    2
   ],
   "fu": [],
   "tag": [
    2
   ]
  }
 },
 "adeebh": {
  "name": "Adeeb_H",
  "initials": "AH",
  "color": "#9333ea",
  "cq": 83,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 5,
  "params": {
   "ss": 2,
   "etq": 0,
   "prob": 0,
   "sol": 3,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the General case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Interrupting the customer flagged in 1 of 6 audits, for example on the General case (Call). Let the customer finish before responding; a short pause shows you are listening and avoids repeat explanations."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing ownership phrases flagged in 1 of 6 audits, for example on the General case (Call). Use ownership statements such as 'I will check this for you' and positive phrasing instead of neutral or negative wording."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 71,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has dropped the product in the store and Cx needs the refund status . JC informed the Cx that the exception has been raised ad the refund will be processed . Where are the JC was suppose to check with Rumela if in case the refund can been provided as an exception but missed . No paology or empathy on call . Need to check the ticket raised and inform the Cx . JC spoke with the store team and informed that to raise the issuse with Service team and check with Rumela . BOD . Call was on hold without informing the Cx . BOD."
   },
   {
    "query": "Shaya Wrong product recieved",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has received an worng product and Cx has shared the images and JC informed that we can proceed for the repalcement and will have the Order picked up and will place an New order and delivery the same . Need to inform the Process of Replacement Order to the Cx more better . BOD ."
   },
   {
    "query": "General",
    "score": 40,
    "ncf": false,
    "date": "Call",
    "comment": "No empathy found, when cx expresses their concern we must acknowledge it. Phrases like \"I apologise for the distress, I understand that you're facing difficulties to change your address. May I know if you have raised an exchange request on your app?\" and Please let the cx finish the query, We must strickly not interrupt the customer. Cx redirected to cs@caratlane.com, Adeeb could have taken the ownership himself by taking the confirmation on whatsapp from registered number and raising a ticket. BOD given by marking slight improvement in solution, going fwd it will be significant."
   },
   {
    "query": "Shaya quality issue",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx Vivid Earrings In Gold-plated 925 Silver was defective & she was not able to lock the earrings. agent assited the cx with the replacement also explined the refund process."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "ustomer reached out regarding a cancelled order for which she had not yet received a refund. The JC assisted the customer by providing the necessary exchange details"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer requested to return a platinum ring gifted to his wife as she did not like the design, and he demanded a money-back refund. AOI: Allow the customer to finish speaking without interrupting or overpowering the conversation. failed to inform the TAT for the refund."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    3
   ],
   "etq": [],
   "prob": [],
   "sol": [
    1,
    3,
    6
   ],
   "fu": [],
   "tag": []
  }
 },
 "karthikn": {
  "name": "Karthik_N",
  "initials": "KN",
  "color": "#1d4ed8",
  "cq": 83,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 6,
  "params": {
   "ss": 4,
   "etq": 0,
   "prob": 1,
   "sol": 1,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 2 of 6 audits, for example on the Refund Status / Delay case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Dead air flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Avoid silent gaps. Tell the customer what you are checking and keep them updated while you work."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 1 of 6 audits, for example on the Refund Status / Delay case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   }
  ],
  "cases": [
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the refund update and JC checked ad informed the details but the dead air on call needs to be avoided . Apology for the delay in refund needs to be there on call .TAT for the refund informed ."
   },
   {
    "query": "15-Day Exchange",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx having size issue with the product and Cx wish to have the product to go with 15 days exchange. Store drop and placing the New order details informed . Cx was asking that the same product with the is avaialble in the store and JC informed the CX that the product will be delivered to the Cx home and regarding the offer details needs to give proper details . New product will be priceed for the New value only and need to have empathy on call ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "lack of enth on call"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer reached out for assistance as her return request had not been processed, noting that the product felt too small and she disliked the design. While the JC pitched a store visit for the return, the customer preferred an online pickup, and the refund (TAT) was not explained"
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer requested to return a Shaya bracelet as she did not like it. The JC sounded monotonous and lacked active listening, forcing the customer to repeat herself multiple times. Avoid distractions during calls and work on delivering a stronger retention pitch"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    4,
    6
   ],
   "etq": [],
   "prob": [
    2
   ],
   "sol": [
    5
   ],
   "fu": [],
   "tag": []
  }
 },
 "shameems": {
  "name": "Shameem_S",
  "initials": "SS",
  "color": "#b45309",
  "cq": 83,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 6,
  "params": {
   "ss": 1,
   "etq": 2,
   "prob": 2,
   "sol": 1,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed CSAT pitch flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Close every interaction by inviting the customer to rate the service."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Probing gaps flagged in 2 of 6 audits, for example on the 15-Day Exchange case (Call). Ask the right questions up front to understand the real issue before offering a solution."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   }
  ],
  "cases": [
   {
    "query": "15-Day Exchange",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know that is the Store Orders can been returned , JC informed the details . JC needs to be more clear that for Online Orders we do have 15 days MB and Return for Online orders but for Store Orders we do have only 15 days exchange and needs to check the reason for the exchange . Need valid probing on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to return the product due to size issue. Need valid probing and One view check . Retention checked but Cx needs refund only . Return raised an refund and Process TAT informed ."
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "cx order was not delivered so OB cal was made & the call went un answered & so cx called back should have confirmed the order ID & SKU."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "customer wanted to return a Shaya product. Although the JC pitched an exchange, the customer insisted on a refund to the original source. Incomplete information was shared, and the refund (TAT) was not communicated."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer wanted assistance with the exchange process for an item purchased using Old Gold Exchange (OGE). AOI: Be crisp and clear when sharing required details, ask for feedback, and transfer the call to the IVR before disconnecting."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention cx wanted to return a product as there was size issue, she wanted to know the refund timeline. agent explined the process & tat, however failed to pitch for IVR & c sat."
   }
  ],
  "paramCaseMap": {
   "ss": [
    5
   ],
   "etq": [
    5,
    6
   ],
   "prob": [
    1,
    3
   ],
   "sol": [
    4
   ],
   "fu": [],
   "tag": []
  }
 },
 "umraf": {
  "name": "Umra_F",
  "initials": "UF",
  "color": "#0f766e",
  "cq": 81,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 7,
  "params": {
   "ss": 2,
   "etq": 1,
   "prob": 0,
   "sol": 3,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Ownership on resolution flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Take the issue end to end: confirm the next step, raise what is needed and tell the customer the timeline."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Tagging / wrap time-out flagged in 2 of 6 audits, for example on the General Policy Query case (Call). Tag every call correctly before wrap time ends."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed CSAT pitch flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Close every interaction by inviting the customer to rate the service."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "15 Days MB has been raised for the Order and Cx said that the product is too small and wish to return the same. Retention tried but Cx needs the MB only . Pick up confirmed . Need apology on call . CSAT Missed on call . BOD."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for EMI Purchase , POP pictched to the Cx . Cx said that she will check and get back . Tagging Missed ."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Very good. Keep the same tone and retentions going fwd. Reduce the rate of speech a bit."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention customer wanted to return a product due to a size issue. While the JC pitched an exchange, the exchange pitch requires improvement."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx refund was delayed As the pick up was done but the refund was not inicited."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to return a defective product. Since the customer had stepped out and needed 10 minutes to send the images, the JC asked them to call back later. This was not the right approach—take ownership by arranging a follow-up instead of asking the customer to call back, and proactively pitch a replacement rather than defaulting to a refund. this will reduce the repet call."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    6
   ],
   "etq": [
    1
   ],
   "prob": [],
   "sol": [
    1,
    4,
    6
   ],
   "fu": [],
   "tag": [
    2
   ]
  }
 },
 "sadiqbashai": {
  "name": "Sadiqbasha_I",
  "initials": "SI",
  "color": "#7c3aed",
  "cq": 79,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 6,
  "params": {
   "ss": 3,
   "etq": 0,
   "prob": 1,
   "sol": 1,
   "fu": 1,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 2 of 6 audits, for example on the General case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Monotone / low energy flagged in 2 of 6 audits, for example on the General case (Call). Bring energy and vary your tone. A lively voice keeps the customer engaged and reassured."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the General case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Failed delivery call and Cx said that he has received the SMS that the delivery is failed without calling the Cx . Cx said that he needs the dleivery of the Orders on the same day post 7.30 Pm and no delay is excepted . Order delivered as per tracking . More confidence on call is needed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "CX said that her Order pick up is not getting done and hodl needs to be work on , BOD . JC informed the update . Cx called us again and the pick up was cancelled and Cx iwll be viisthing the Store ad will drop the product . JC was suppose to pictch for the same in the earlier call . BOD. No Retention efforts found on call ."
   },
   {
    "query": "General",
    "score": 33,
    "ncf": false,
    "date": "Call",
    "comment": "Product was broken, JC failed to apologise. Interrupted the cx, and phrases like \"jo bhi ho\" should be avoided."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "JC spoke with the store via the customer's phone as the store was unable to raise the exchange request, and assisted the customer with the required information. be crisp & clear do not muffle, please be attentive on calls"
   },
   {
    "query": "Refund Status / Delay",
    "score": 90,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's (MB) request was not possible because the CTC amount from their profile was used, causing a delay in the MB process. This is due to a technical issue resulting in incorrect updates. AOI: The agent should avoid delayed follow-ups"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Retention customer disliked the quality of the Shaya jewellery and expressed strong disappointment. Having lost trust in Shaya products, she refused to purchase or exchange for any other item."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    3,
    4
   ],
   "etq": [],
   "prob": [
    2
   ],
   "sol": [
    3
   ],
   "fu": [
    5
   ],
   "tag": []
  }
 },
 "shazunnisas": {
  "name": "Shazunnisa_S",
  "initials": "SS",
  "color": "#0369a1",
  "cq": 78,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 8,
  "params": {
   "ss": 3,
   "etq": 1,
   "prob": 1,
   "sol": 3,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Retention not attempted flagged in 2 of 6 audits, for example on the Refund Status / Delay case (Call). Offer exchange, alternatives or the retention options available before moving to cancellation or refund."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed CSAT pitch flagged in 1 of 6 audits, for example on the Product Broken / Damaged case (Call). Close every interaction by inviting the customer to rate the service."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Return has been raised for the SHAYA product for 15 days MB . Pick up was cancelled and JC raised and the picm up has been done and refund initiated . No Retention effort on call and JC nt checked the reason for the return also . Need apology for the delay happened ."
   },
   {
    "query": "Product Broken / Damaged",
    "score": 69,
    "ncf": false,
    "date": "Call",
    "comment": "Store Order and Cx is not feeling good with the product since the product is facing the lock issue and its an exchange Order from Store . JC informed to opt for replacement or exchange since the issue is with the store . Cx agreed . Need apology and empath on call and C SAT Needs to be picteched . BOD."
   },
   {
    "query": "General",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "cx refund was not processed Cx wanted an update as the previous request was auto closed due to some tech issue.Agent could have pitched for exchage."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to return a few products because the sizes were not as expected, and there was no exchange pitch on the call"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer requested a return for a Shaya product due to a quality issue, but the reverse pickup has still not been completed despite multiple follow-up calls. AOI: Ensure you apologize to the customer when placing them on a long hold."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    6
   ],
   "etq": [
    2
   ],
   "prob": [
    1
   ],
   "sol": [
    1,
    4,
    5
   ],
   "fu": [],
   "tag": []
  }
 },
 "asrarahmedp": {
  "name": "Asrarahmed_P",
  "initials": "AP",
  "color": "#ea580c",
  "cq": 73,
  "audits": 5,
  "ncf": 0,
  "totalErrors": 6,
  "params": {
   "ss": 2,
   "etq": 1,
   "prob": 0,
   "sol": 3,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 5 audits, for example on the General Policy Query case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 1 of 5 audits, for example on the General case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Monotone / low energy flagged in 1 of 5 audits, for example on the General case (Call). Bring energy and vary your tone. A lively voice keeps the customer engaged and reassured."
   }
  ],
  "cases": [
   {
    "query": "General Policy Query",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has dropped the product in the store and Cx needs the refund status . JC checked the details and informed that TC plan amount has been used and amount cant been refunded . Cx was irate and informed that he will be escalating the same and JC shared the grievances email id to the Cx . Where are the JC was suppos to chekc with Rumela if in case the refund can been provided as an exception but missed . No paology or empathy on call ."
   },
   {
    "query": "General",
    "score": 67,
    "ncf": false,
    "date": "Call",
    "comment": "Tone and Manner could be much better, the call sounded sleepy/not interested."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer wanted to return the product to buy a different item, as she could not find the return option in the app. The JC pitched an exchange, which the customer declined in favor of a refund. Additionally, she noted that multiple delays in reverse pickups which have delayed her refund. Pitch for CSAT before ending the call."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer wanted to return a product after an initial online refund request was closed without the reverse pickup being completed. The customer then visited the store, where the return was initially denied, though the store later agreed to process the refund after the agent intervened. AOI: Maintain a more welcoming tone and pitch for CSAT at the end of the call. no pitch for retention done on the call."
   },
   {
    "query": "15-Day Exchange",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Offer a direct replacement for damaged deliveries when the customer prefers the same product, instead of pitching alternative items"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2
   ],
   "etq": [
    3
   ],
   "prob": [],
   "sol": [
    1,
    4,
    5
   ],
   "fu": [],
   "tag": []
  }
 },
 "hudaa": {
  "name": "Huda_A",
  "initials": "HA",
  "color": "#a21caf",
  "cq": 71,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 11,
  "params": {
   "ss": 3,
   "etq": 2,
   "prob": 0,
   "sol": 4,
   "fu": 1,
   "tag": 1
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Retention not attempted flagged in 2 of 6 audits, for example on the Refund Status / Delay case (Whatsapp). Offer exchange, alternatives or the retention options available before moving to cancellation or refund."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed CSAT pitch flagged in 1 of 6 audits, for example on the Reverse pick up / delay case (Call). Close every interaction by inviting the customer to rate the service."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 25,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has not received the delivery of the Order and the same is getting delayed. Cx was extreme irate due to the delau in delibvery and needs the update on the Order delivery and JC informed that she will check and call back . JC has promised call back with an update to the Cx but no call back found .BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that she needs to have the Order picked up and refund needs to be processed since the Offers are changed and not looking for any purchases now . SHAYA products , JC informed that she will check and raise the KF for return but same was raised by Saalman and on process . BOD . Need more ownership on call ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 94,
    "ncf": false,
    "date": "Call",
    "comment": "avoid long hold"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "The customer inquired about an update on her Shaya return order. The JC failed to confirm the return details, and the exchange pitch needs improvement. inform the cx exchange process will me quicker than MB"
   },
   {
    "query": "Reverse pick up / delay",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer reached out for an update as his reverse pickup had not been completed, and the JC assured him that an agent would call him back. Note: This was an exchange pickup rather than a Money Back (MB) return. AOI: Ask for feedback and transfer the call to the IVR at the end of the interaction. BOD given for mark downs."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Retention Customer reached out online for assistance after her in-store refund request for a mangalsutra was denied. AOI: Improve the retention pitch, listen actively to assist accordingly, and speak directly with the store via the customer's phone to help resolve the issue."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    6
   ],
   "etq": [
    3,
    5
   ],
   "prob": [],
   "sol": [
    1,
    2,
    4,
    6
   ],
   "fu": [
    1
   ],
   "tag": [
    5
   ]
  }
 },
 "noorjahanr": {
  "name": "Noorjahan_R",
  "initials": "NR",
  "color": "#15803d",
  "cq": 66,
  "audits": 6,
  "ncf": 0,
  "totalErrors": 10,
  "params": {
   "ss": 5,
   "etq": 1,
   "prob": 0,
   "sol": 4,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 3 of 6 audits, for example on the Shaya Product Quality Issue case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Ownership on resolution flagged in 3 of 6 audits, for example on the Shaya Product Quality Issue case (Call). Take the issue end to end: confirm the next step, raise what is needed and tell the customer the timeline."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Tone not inviting flagged in 1 of 6 audits, for example on the General case (Call). Keep the tone warm and open so the customer feels comfortable asking follow-up questions, especially when they are frustrated."
   }
  ],
  "cases": [
   {
    "query": "Shaya Product Quality Issue",
    "score": 38,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has informed us that he has purchased an SHAYA product and the same is truning black , JC checked the details over the call and long and multiple dead airs on the call needs to be avoided. JC informed the Cx to share the images over the WA and Cx agreed so that she can check for the replacement but for the same needs get CE approved but the JC has raised for pick up of the product . Tagging needs to be done in Shaya Quality Issue not in 15 days MB ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Due to weight difference and Cx didnt liked design of the product and wish to go with 15 days MB . Hold on call needs to be worked on . Need more Retention efforts on call and Cx needs to know the Xclusive points will be returned or not . No empathy and apology on call ."
   },
   {
    "query": "General",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "Need to work on tone and manner."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "customer shaya was tarnished and requested a return. The agent needs to communicate information more clearly and failed to show empathy when the customer expressed frustration over the issue."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to retuan on product as she did not like the product. no retention pitch on the call."
   },
   {
    "query": "Delivery related",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "The customer explained at the start of the call that although she had received her products, the order was not marked as delivered, preventing her from raising a return. The JC failed to understand this, forcing the customer to repeat herself—allow the customer to finish speaking without overpowering the conversation. Additionally, the JC failed to raise a ticket resulting in a 24-hour resolution delay."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    3,
    4,
    6
   ],
   "etq": [
    1
   ],
   "prob": [],
   "sol": [
    1,
    2,
    5,
    6
   ],
   "fu": [],
   "tag": []
  }
 },
 "shoaibs": {
  "name": "Shoaib_S",
  "initials": "SS",
  "color": "#4f46e5",
  "cq": 62,
  "audits": 6,
  "ncf": 1,
  "totalErrors": 8,
  "params": {
   "ss": 3,
   "etq": 0,
   "prob": 0,
   "sol": 4,
   "fu": 1,
   "tag": 0
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Ownership on resolution flagged in 2 of 6 audits, for example on the Return Initiation / Request case (Call). Take the issue end to end: confirm the next step, raise what is needed and tell the customer the timeline."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 1 of 6 audits, for example on the General case (Call). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology early on changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Recommendation",
    "text": "Retention not attempted flagged in 1 of 6 audits, for example on the Return Initiation / Request case (Call). Offer exchange, alternatives or the retention options available before moving to cancellation or refund."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "15 Days MB refund has been processed but the Cx has not received the refund , JC checked the details and call was on hold but disconnected later JC has called the Cx but call was not connected SMS was to be sent but missed. Need apology on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Cx has dropped the product in the store and Cx needs the refund status . JC informed the Cx that the exception has been raised ad the refund will be processed . Where are the JC was suppose to check with Rumela if in case the refund can been provided as an exception but missed . No paology or empathy on call . Need to check the ticket raised and inform the Cx ."
   },
   {
    "query": "General",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "good work, need more empathy."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx TP pkt was damaged so she wanted to drop it at the store see and buy. JC assisted the cx with all details."
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Customer requested a refund, stating that the package arrived empty without any product inside. The JC overlooked this detail and initiated the refund directly without raising a proper ticket or escalating the issue. BOD"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Retention cx wanted to return shaya products as the quality did not match her expection. she wanted make the purchase from store later Wanted the refund to be inicited to source. ask cx atlest once for profile balance before iniciting the refund."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    3,
    5
   ],
   "etq": [],
   "prob": [],
   "sol": [
    1,
    2,
    5,
    6
   ],
   "fu": [
    1
   ],
   "tag": []
  }
 }
};
const PARAM_LABELS = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution & Rec.", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_SHORT = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_COLORS = {"ss": "#ea580c", "etq": "#db2777", "prob": "#2563eb", "sol": "#dc2626", "fu": "#16a34a", "tag": "#7c3aed"};
