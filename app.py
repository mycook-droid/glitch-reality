from flask import Flask, render_template, jsonify
import random

app = Flask(__name__)

DIMENSIONS = [
    {
        'id': 'matrix',
        'name': 'THE MATRIX',
        'subtitle': 'You took the wrong pill.',
        'number': '01',
        'color': '#00FF41',
        'bg': '#000000',
        'accent': '#003B00',
        'vibe': 'matrix'
    },
    {
        'id': 'vaporwave',
        'name': 'A E S T H E T I C',
        'subtitle': 'Everything was better in 1987.',
        'number': '02',
        'color': '#FF71CE',
        'bg': '#0D0221',
        'accent': '#B967FF',
        'vibe': 'vaporwave'
    },
    {
        'id': 'void',
        'name': 'THE VOID',
        'subtitle': 'The void is staring back.',
        'number': '03',
        'color': '#FFFFFF',
        'bg': '#000000',
        'accent': '#1a1a1a',
        'vibe': 'void'
    },
    {
        'id': 'glitch',
        'name': 'ERR0R_404',
        'subtitle': 'Reality.exe has stopped working.',
        'number': '04',
        'color': '#FF0000',
        'bg': '#000000',
        'accent': '#1a0000',
        'vibe': 'glitch'
    },
    {
        'id': 'space',
        'name': 'DEEP SPACE',
        'subtitle': 'No one can hear you refresh.',
        'number': '05',
        'color': '#00F5FF',
        'bg': '#000011',
        'accent': '#0a0a2e',
        'vibe': 'space'
    },
    {
        'id': 'bsod',
        'name': 'SYSTEM FAILURE',
        'subtitle': 'A problem has been detected.',
        'number': '06',
        'color': '#FFFFFF',
        'bg': '#0000AA',
        'accent': '#0000AA',
        'vibe': 'bsod'
    },
]

# Secret final dimension — only reachable via /reality100
DIMENSION_FINAL = {
    'id': 'reality100',
    'name': 'REALITY: 100%',
    'subtitle': 'You actually made it. There is nothing here.',
    'number': '07',
    'color': '#FFD700',
    'bg': '#0a0a0a',
    'accent': '#1a1500',
    'vibe': 'reality100'
}

@app.route('/')
def landing():
    return render_template('landing.html')

@app.route('/enter')
def enter():
    dimension = random.choice(DIMENSIONS)
    return render_template('index.html', d=dimension, VIBE=dimension['vibe'])

@app.route('/reality100')
def reality100():
    return render_template('index.html', d=DIMENSION_FINAL, VIBE=DIMENSION_FINAL['vibe'])

@app.route('/api/dimension')
def get_dimension():
    return jsonify(random.choice(DIMENSIONS))

if __name__ == '__main__':
    app.run(debug=True)