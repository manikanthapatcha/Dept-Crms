// ============================================================
// Student 5th Semester Results
// This file must be loaded AFTER students1.js and students2.js
// (which define STUDENT_DATA). It patches each student record
// with their sem5 data by matching regno.
// ============================================================

const SEM5_DATA = [
    {
        "regno": "23K61A4401",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "B", "OS": "A", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.11,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4402",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "S", "ATCD": "A", "OS": "A", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.37,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4403",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "A", "ATCD": "C", "OS": "C", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.26,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4404",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "B", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.37,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4405",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "S", "ATCD": "A", "OS": "B", "CN": "A",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.98,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4406",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "E", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "B", "UID_LAB": "B", "FSD-1_LAB": "B", "CN_LAB": "B", "CSP": "C"
                },
                "status": "PASS",
                "sgpa": 6.74,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4407",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "C", "OS": "B", "CN": "A",
                    "ML_LAB": "B", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "B"
                },
                "status": "PASS",
                "sgpa": 8.15,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4408",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "C", "ATCD": "C", "OS": "A", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.41,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4409",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "C", "OS": "B", "CN": "A",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.65,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4410",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "E", "ATCD": "C", "OS": "C", "CN": "B",
                    "ML_LAB": "B", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "B"
                },
                "status": "PASS",
                "sgpa": 7.43,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4411",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "D", "ATCD": "D", "OS": "C", "CN": "B",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.37,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4412",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "C", "ATCD": "C", "OS": "A", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.46,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4413",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "C", "ATCD": "D", "OS": "C", "CN": "S",
                    "ML_LAB": "B", "UID_LAB": "A", "FSD-1_LAB": "B", "CN_LAB": "C", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.67,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4414",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "D", "ATCD": "D", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "B", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.41,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4415",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "C", "OS": "A", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.80,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4416",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "C", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.54,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4417",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "D", "OS": "B", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.43,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4418",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "C", "OS": "A", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.80,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4419",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "D", "ATCD": "E", "OS": "C", "CN": "B",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "B", "CN_LAB": "B", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.07,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4420",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "C", "OS": "C", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.59,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4421",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "D", "OS": "B", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.43,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4422",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "C", "OS": "D", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.93,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4423",
        "name": "Jannu Yuva Kiran",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "A", "ATCD": "C", "OS": "D", "CN": "D",
                    "ML_LAB": "B", "UID_LAB": "C", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "B"
                },
                "status": "PASS",
                "sgpa": 7.22,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4424",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "F", "ATCD": "E", "OS": "E", "CN": "E",
                    "ML_LAB": "D", "UID_LAB": "D", "FSD-1_LAB": "B", "CN_LAB": "D", "CSP": "D"
                },
                "status": "FAIL",
                "sgpa": null,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4425",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "C", "ATCD": "B", "OS": "C", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.65,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4426",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "A", "ATCD": "B", "OS": "C", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.78,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4427",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "S", "OS": "B", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.37,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4428",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "C", "ATCD": "B", "OS": "D", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "B"
                },
                "status": "PASS",
                "sgpa": 7.70,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4429",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "C", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.28,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4430",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "C", "OS": "D", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.98,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4431",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "B", "OS": "E", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "B", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.76,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4432",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "A", "ATCD": "B", "OS": "C", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.46,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4433",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "A", "ATCD": "A", "OS": "D", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.63,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4434",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "A", "OS": "C", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.72,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4435",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "F", "AOR": "E", "ATCD": "E", "OS": "F", "CN": "E",
                    "ML_LAB": "B", "UID_LAB": "B", "FSD-1_LAB": "C", "CN_LAB": "C", "CSP": "C"
                },
                "status": "FAIL",
                "sgpa": null,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4436",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "A", "OS": "B", "CN": "A",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.74,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4437",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "S", "OS": "A", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.37,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4438",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "C", "ATCD": "A", "OS": "A", "CN": "B",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "B", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.22,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4439",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "A",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "B"
                },
                "status": "PASS",
                "sgpa": 8.39,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4440",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "C", "ATCD": "D", "OS": "D", "CN": "D",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.31,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4441",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "B", "OS": "A", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.74,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4442",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "C", "ATCD": "A", "OS": "A", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.91,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4443",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "B", "OS": "A", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.50,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4444",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "F", "AOR": "E", "ATCD": "D", "OS": "E", "CN": "F",
                    "ML_LAB": "C", "UID_LAB": "D", "FSD-1_LAB": "B", "CN_LAB": "B", "CSP": "B"
                },
                "status": "FAIL",
                "sgpa": null,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4445",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "S", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "B", "CN_LAB": "B", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.98,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4446",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "D", "OS": "B", "CN": "C",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.30,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4447",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "C",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.20,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4448",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "B", "OS": "A", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.22,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4449",
        "semesters": {
            "sem5": {
                "subjects": {},
                "status": null,
                "sgpa": null,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4450",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "S", "AOR": "A", "ATCD": "S", "OS": "A", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 9.28,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4451",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.91,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4452",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "D", "ATCD": "D", "OS": "C", "CN": "E",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 6.96,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4453",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "D", "ATCD": "C", "OS": "A", "CN": "D",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.07,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4454",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.59,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4455",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "A", "ATCD": "C", "OS": "C", "CN": "B",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.17,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4456",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "E", "ATCD": "C", "OS": "E", "CN": "E",
                    "ML_LAB": "C", "UID_LAB": "E", "FSD-1_LAB": "B", "CN_LAB": "C", "CSP": "C"
                },
                "status": "PASS",
                "sgpa": 6.09,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4457",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "S", "AOR": "S", "ATCD": "A", "OS": "A", "CN": "S",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 9.74,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4458",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "A", "OS": "C", "CN": "A",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.65,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4459",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "A", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "B", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.87,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4460",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "S",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.83,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4461",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "A", "OS": "B", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "S", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 9.09,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4462",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "A", "ATCD": "C", "OS": "C", "CN": "C",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.11,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4463",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "B", "ATCD": "B", "OS": "B", "CN": "C",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.46,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4464",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "A", "ATCD": "B", "OS": "B", "CN": "B",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.78,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4465",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "B", "AOR": "A", "ATCD": "B", "OS": "B", "CN": "B",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.72,
                "credits": 23
            }
        }
    },
    {
        "regno": "23K61A4466",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "B", "ATCD": "A", "OS": "B", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "A", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 8.89,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4401",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "A", "AOR": "C", "ATCD": "B", "OS": "C", "CN": "A",
                    "ML_LAB": "S", "UID_LAB": "S", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 8.63,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4402",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "A", "ATCD": "B", "OS": "C", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "A", "FSD-1_LAB": "A", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.96,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4403",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "F", "AOR": "D", "ATCD": "B", "OS": "D", "CN": "D",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "FAIL",
                "sgpa": null,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4404",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "C", "AOR": "B", "ATCD": "C", "OS": "D", "CN": "C",
                    "ML_LAB": "S", "UID_LAB": "B", "FSD-1_LAB": "S", "CN_LAB": "A", "CSP": "S"
                },
                "status": "PASS",
                "sgpa": 7.89,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4405",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "C", "ATCD": "B", "OS": "D", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "B", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 7.46,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4406",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "E", "AOR": "E", "ATCD": "D", "OS": "D", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "B", "CN_LAB": "A", "CSP": "A"
                },
                "status": "PASS",
                "sgpa": 6.74,
                "credits": 23
            }
        }
    },
    {
        "regno": "24K65A4407",
        "semesters": {
            "sem5": {
                "subjects": {
                    "ML": "D", "AOR": "D", "ATCD": "D", "OS": "D", "CN": "C",
                    "ML_LAB": "A", "UID_LAB": "C", "FSD-1_LAB": "A", "CN_LAB": "B", "CSP": "A"
                },
                "status": "FAIL",
                "sgpa": null,
                "credits": 23
            }
        }
    }
];

// ============================================================
// Merge sem5 data into the existing STUDENT_DATA array
// (STUDENT_DATA must already be defined by students1.js + students2.js)
// ============================================================
(function mergeSem5() {
    if (typeof STUDENT_DATA === 'undefined') {
        console.error('[sem5] STUDENT_DATA is not defined. Make sure students1.js and students2.js are loaded first.');
        return;
    }

    // Build a quick lookup map: regno -> student record
    const studentMap = {};
    STUDENT_DATA.forEach(function(student) {
        studentMap[student.regno] = student;
    });

    SEM5_DATA.forEach(function(sem5Record) {
        const target = studentMap[sem5Record.regno];
        if (target) {
            // Patch semesters with sem5
            Object.assign(target.semesters, sem5Record.semesters);
        } else {
            console.warn('[sem5] No existing student found for regno:', sem5Record.regno);
        }
    });

    console.log('[sem5] Successfully merged semester 5 data for', SEM5_DATA.length, 'students.');

    // CRITICAL FIX: The UI relies on localStorage ('crms_students') rather than STUDENT_DATA in memory
    // after the initial load. Since Sem 5 data is injected dynamically, we must force the localStorage
    // to sync with the now-patched STUDENT_DATA object, otherwise users see cached data up to Sem 4.
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('crms_students', JSON.stringify(STUDENT_DATA));
        console.log('[sem5] Force-synchronized local storage to display Semester 5 data correctly.');
    }
})();
