let classifier;
let label = '';
let button;

function setup(){
  ml5.setBackend("webgl");
  createCanvas(windowWidth, windowHeight);

  button = createButton('LOG IN');
  button.position(width/2 - 50, height/2 + 150);
  button.style('background-color', color(0,0,0,0));
  button.style('color',color(0, 100, 0));
  button.style('font-size','16px');
  button.style('border-radius','5px');
  button.style('width','100px');
  button.style('padding', '0.8em');

  button.mousePressed(pageLoad);

  let constraints = {
    video: {
      mandatory: {
        maxWidth: 64,
        maxHeight: 64,
      },
      optional: [{
         maxFrameRate: 10
     }]
    },
    audio: false
  };

  capture = createCapture(constraints);
  capture.hide();

  let options = {
    inputs: [64, 64, 4],
    task: "imageClassification",
    debug: true,
  }

  classifier = ml5.neuralNetwork(options);

const modelInfo = {
    model: 'model/model.json',
    metadata: 'model/model_meta.json',
    weights: 'model/model.weights.bin'
  };

  classifier.load(modelInfo, modelLoaded);
}

// function keyPressed(){
//   if (key == 't') {
//     classifier.normalizeData();
//     const trainingOptions = {
//     epochs: 32,
//     batchSize: 12,  
//   };
//     classifier.train(trainingOptions, finishedTraining);
//   } else if (key == 's') {
//     classifier.saveData()
//   } else if (key == 'q') {
//     classifier.save();
//   }else {
//     addExample(key);
//   }
// }

// function addExample(label){
//   const img = capture.get();
//   img.resize(64, 64);
//   let inputImage = {image: img};
//   let target = { label };
//   console.log("Added Example: ", label);
//   console.log(capture.width, capture.height)
//   classifier.addData(inputImage, target);
// }

function modelLoaded() {
  classify();
}

function classify(){
  const img = capture.get();
  img.resize(64, 64);
  inputImage = {image: img};
  classifier.classify(inputImage, handleResults);
}

function handleResults(results, error) {
  if (error) {
    console.error(error);
    return;
  }
  label = results[0].label;
//   console.log(results);
  classify();
}

function draw(){
  background(255);
  image(capture, width/2 -150, height/4, 300, 300);
  textSize(32);
  textAlign(LEFT, CENTER);
  fill(0, 0, 0);
  text('PHS', 50, 50);
  textSize(12);
  textAlign(LEFT, CENTER);
  fill(0, 0, 0);
  text('Palantir Health Service', 20, 70);
  textSize(24);
  textAlign(CENTER, CENTER);
  fill(0, 0, 0);
  if (label == 'l'){
    text('Identified: Lucas Grant', width/2, height/1.8);
    text('Please log in', width/2, height/1.7);
  } else {
    text('Identified: Unidentified', width/2, height/1.8);
    text('Identification required for log in', width/2, height/1.7);
  }
}

function pageLoad(){
    if (label == 'l'){
        window.location.assign("lucasgrant-phs.html");
    }
}