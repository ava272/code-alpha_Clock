from flask import Flask,jsonify
import psutil

app = Flask(__name__)

@app.route("/system")

def system():

    return jsonify({
        "cpu": psutil.cpu_percent(),
        "ram": psutil.virtual_memory().percent,
        "battery": psutil.sensors_battery().percent
    })

app.run(debug=True)