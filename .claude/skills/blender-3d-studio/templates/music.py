# Only when `make.py sound` (automatic) is not enough. Run: make.py music music.py
import sound as S
S.start(6.0); S.bed('warm', 6.0); S.put(S.whoosh(.6), 2.9, .4); S.put(S.pop(), 3.3, .5)
S.save('music.wav')
