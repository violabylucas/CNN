let classifier;
let label = '';

function setup(){
  ml5.setBackend("webgl");
  createCanvas(200, 200);

  let constraints = {
    video: {
      mandatory: {
        maxWidth: 64,
        maxHeight: 64,
      },
      optional: [{ maxFrameRate: 10 }]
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
}

function keyPressed(){
  if (key == 't') {
    classifier.normalizeData();
    const trainingOptions = {
    epochs: 32,
    batchSize: 12,  
  };
    classifier.train(trainingOptions, finishedTraining);
  } else if (key == 's') {
    classifier.saveData()
  } else if (key == 'q') {
    classifier.save();
  }else {
    addExample(key);
  }
}

function addExample(label){
  const img = capture.get();
  img.resize(64, 64);
  let inputImage = {image: img};
  let target = { label };
  console.log("Added Example: ", label);
  console.log(capture.width, capture.height)
  classifier.addData(inputImage, target);
}

function finishedTraining() {
  classify();
}

function classify(){
  const img = capture.get();
  img.resize(64, 64);
  inputImage = {image: img};
  classifier.classify(inputImage, handleResults)
}

function handleResults(results, error) {
  if (error) {
    console.error(error);
    return;
  }
  label = results[0].label;
  console.log(results);
  classify();
}

function draw(){
  background(0);
  image(capture, 0, 0, width, height);
  textSize(64);
  textAlign(CENTER, CENTER);
  fill(255);
  text(label, width/2, height/2);
}