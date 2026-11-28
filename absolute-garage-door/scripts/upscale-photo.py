"""2x super-resolution of a Facebook-size client photograph (EDSR, OpenCV).
Enhances presentation only: same frame, same content, more pixels."""
import sys, time, cv2
model, src, dst = sys.argv[1], sys.argv[2], sys.argv[3]
sr = cv2.dnn_superres.DnnSuperResImpl_create()
sr.readModel(model); sr.setModel("edsr", 2)
im = cv2.imread(src); t = time.time()
out = sr.upsample(im)
cv2.imwrite(dst, out, [cv2.IMWRITE_JPEG_QUALITY, 93])
print(src.split("/")[-1], im.shape[1::-1], "->", out.shape[1::-1], "%.0fs" % (time.time() - t))
