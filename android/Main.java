package app.dotcurrency.converter;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.content.Intent;
import android.net.Uri;
public class Main extends Activity {
 public void onCreate(Bundle state){
  super.onCreate(state);
  WebView w=new WebView(this);
  w.setBackgroundColor(0xff111111);
  android.widget.FrameLayout safeArea=new android.widget.FrameLayout(this);
  safeArea.setBackgroundColor(0xff111111);
  safeArea.setFitsSystemWindows(true);
  safeArea.addView(w, -1, -1);
  setContentView(safeArea);
  WebSettings s=w.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  w.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView view,String url){
    if(url.equals("https://www.exchangerate-api.com/")){
     Intent intent=new Intent(Intent.ACTION_VIEW,Uri.parse(url));
     try{startActivity(intent);}catch(android.content.ActivityNotFoundException ignored){}
    }
    return true;
   }
  });
  try(java.io.InputStream input=getAssets().open("Converter.html")){
   String html=new java.util.Scanner(input,"UTF-8").useDelimiter("\\A").next();
   w.loadDataWithBaseURL("https://appassets.androidplatform.net/",html,"text/html","UTF-8",null);
  }catch(Exception e){throw new IllegalStateException(e);}
 }
}
